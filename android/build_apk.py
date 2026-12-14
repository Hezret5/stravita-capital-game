# -*- coding: utf-8 -*-
"""Сборка Android APK без Gradle: только инструменты Android SDK + JDK 11.

Шаги: копирование dist -> assets/www, aapt2 compile/link, javac, d8,
упаковка classes.dex, zipalign, подпись apksigner.
"""
import os
import shutil
import subprocess
import sys
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ANDROID = os.path.join(ROOT, "android")
MAIN = os.path.join(ANDROID, "app", "src", "main")
ASSETS_WWW = os.path.join(MAIN, "assets", "www")
DIST = os.path.join(ROOT, "dist")
BUILD = os.path.join(ANDROID, "build")
KEYSTORE_DIR = os.path.join(ANDROID, "keystore")
KEYSTORE = os.path.join(KEYSTORE_DIR, "stravita-release.keystore")
OUT_APK = os.path.join(ROOT, "stravita-capital-game.apk")

SDK = os.path.join(os.environ.get("LOCALAPPDATA", ""), "Android", "Sdk")
BT = os.path.join(SDK, "build-tools", "34.0.0")
ANDROID_JAR = os.path.join(SDK, "platforms", "android-34", "android.jar")
JDK = os.environ.get(
    "STRAVITA_JDK",
    r"C:\Program Files\Microsoft\jdk-11.0.16.101-hotspot\bin",
)
JAVA = os.path.join(JDK, "java.exe")
JAVAC = os.path.join(JDK, "javac.exe")
KEYTOOL = os.path.join(JDK, "keytool.exe")
AAPT2 = os.path.join(BT, "aapt2.exe")
ZIPALIGN = os.path.join(BT, "zipalign.exe")
D8_JAR = os.path.join(BT, "lib", "d8.jar")
APKSIGNER_JAR = os.path.join(BT, "lib", "apksigner.jar")

KS_PASS = "stravita2026"
KS_ALIAS = "stravita"


def run(args, **kw):
    print(">", " ".join(args))
    subprocess.run(args, check=True, **kw)


def copy_www():
    if not os.path.isdir(DIST):
        sys.exit("Нет папки dist — сначала выполните npm run build")
    if os.path.isdir(ASSETS_WWW):
        shutil.rmtree(ASSETS_WWW)
    shutil.copytree(DIST, ASSETS_WWW)
    count = sum(len(f) for _, _, f in os.walk(ASSETS_WWW))
    print("assets/www: файлов", count)


def ensure_keystore():
    os.makedirs(KEYSTORE_DIR, exist_ok=True)
    if os.path.exists(KEYSTORE):
        print("Keystore уже есть:", KEYSTORE)
        return
    run([
        KEYTOOL, "-genkeypair", "-v",
        "-keystore", KEYSTORE,
        "-alias", KS_ALIAS,
        "-keyalg", "RSA", "-keysize", "2048",
        "-validity", "10000",
        "-storepass", KS_PASS, "-keypass", KS_PASS,
        "-dname", "CN=Stravita Capital Game, OU=Game, O=Stravita, L=Minsk, C=BY",
    ])


def main():
    for tool in (JAVA, JAVAC, KEYTOOL, AAPT2, ZIPALIGN, D8_JAR, APKSIGNER_JAR, ANDROID_JAR):
        if not os.path.exists(tool):
            sys.exit("Не найден инструмент: " + tool)

    copy_www()
    ensure_keystore()

    if os.path.isdir(BUILD):
        shutil.rmtree(BUILD)
    gen_dir = os.path.join(BUILD, "gen")
    classes_dir = os.path.join(BUILD, "classes")
    dex_dir = os.path.join(BUILD, "dex")
    for d in (gen_dir, classes_dir, dex_dir):
        os.makedirs(d)

    res_zip = os.path.join(BUILD, "res.zip")
    run([AAPT2, "compile", "--dir", os.path.join(MAIN, "res"), "-o", res_zip])

    unaligned = os.path.join(BUILD, "app-unaligned.apk")
    run([
        AAPT2, "link",
        "-o", unaligned,
        "-I", ANDROID_JAR,
        "--manifest", os.path.join(MAIN, "AndroidManifest.xml"),
        "-R", res_zip,
        "-A", os.path.join(MAIN, "assets"),
        "--java", gen_dir,
        "--auto-add-overlay",
        "--min-sdk-version", "24",
        "--target-sdk-version", "34",
        "--version-code", "1",
        "--version-name", "1.0.0",
    ])

    java_files = []
    for base, _, files in os.walk(os.path.join(MAIN, "java")):
        java_files += [os.path.join(base, f) for f in files if f.endswith(".java")]
    for base, _, files in os.walk(gen_dir):
        java_files += [os.path.join(base, f) for f in files if f.endswith(".java")]
    run([
        JAVAC, "-source", "8", "-target", "8",
        "-bootclasspath", ANDROID_JAR,
        "-encoding", "UTF-8",
        "-d", classes_dir,
    ] + java_files)

    class_files = []
    for base, _, files in os.walk(classes_dir):
        class_files += [os.path.join(base, f) for f in files if f.endswith(".class")]
    run([
        JAVA, "-cp", D8_JAR, "com.android.tools.r8.D8",
        "--release", "--lib", ANDROID_JAR, "--min-api", "24",
        "--output", dex_dir,
    ] + class_files)

    # Перепаковка с добавлением classes.dex: так локальные заголовки zip согласованы
    dex_file = os.path.join(dex_dir, "classes.dex")
    packed = os.path.join(BUILD, "app-packed.apk")
    with zipfile.ZipFile(unaligned, "r") as src, \
            zipfile.ZipFile(packed, "w", zipfile.ZIP_DEFLATED) as dst:
        for info in src.infolist():
            data = src.read(info.filename)
            zi = zipfile.ZipInfo(info.filename, date_time=info.date_time)
            zi.compress_type = info.compress_type
            zi.external_attr = info.external_attr
            dst.writestr(zi, data)
        dst.write(dex_file, "classes.dex", compress_type=zipfile.ZIP_DEFLATED)

    aligned = os.path.join(BUILD, "app-aligned.apk")
    run([ZIPALIGN, "-f", "-p", "4", packed, aligned])

    signed = os.path.join(BUILD, "app-signed.apk")
    run([
        JAVA, "-jar", APKSIGNER_JAR, "sign",
        "--ks", KEYSTORE,
        "--ks-key-alias", KS_ALIAS,
        "--ks-pass", "pass:" + KS_PASS,
        "--key-pass", "pass:" + KS_PASS,
        "--out", signed,
        aligned,
    ])
    shutil.copyfile(signed, OUT_APK)
    size = os.path.getsize(OUT_APK)
    print("APK готов:", OUT_APK, "(%.2f МБ)" % (size / 1048576.0))

    run([JAVA, "-jar", APKSIGNER_JAR, "verify", "--verbose", "--print-certs", OUT_APK])
    run([AAPT2, "dump", "badging", OUT_APK])


if __name__ == "__main__":
    main()
