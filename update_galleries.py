#!/usr/bin/env python3
"""
Galeri Güncelleme Script'i
GaleriGorselleri klasöründeki fotoğrafları ilgili ilanların gallery bölümüne kopyalar
"""

import os
import shutil
from pathlib import Path

# Temel dizinler
BASE_DIR = Path(__file__).parent
GALERI_SOURCE = BASE_DIR / "GaleriGorselleri"
ASSETS_LISTINGS = BASE_DIR / "assets" / "listings"

def update_gallery(ilan_number):
    """Belirtilen ilan numarası için galeri fotoğraflarını güncelle"""
    ilan_name = f"ilan-{ilan_number}"
    source_dir = GALERI_SOURCE / ilan_name
    target_dir = ASSETS_LISTINGS / ilan_name / "gallery"
    
    # Kaynak klasör kontrolü
    if not source_dir.exists():
        print(f"⚠️  {ilan_name} klasörü bulunamadı, atlanıyor...")
        return False
    
    # Fotoğraf kontrolü
    photos = list(source_dir.glob("g*.jpg")) + list(source_dir.glob("g*.png"))
    if len(photos) == 0:
        print(f"⚠️  {ilan_name} klasöründe fotoğraf bulunamadı, atlanıyor...")
        return False
    
    # Hedef klasörü oluştur
    target_dir.mkdir(parents=True, exist_ok=True)
    
    # Fotoğrafları kopyala
    copied_count = 0
    for photo in sorted(photos):
        target_file = target_dir / photo.name
        shutil.copy2(photo, target_file)
        copied_count += 1
    
    print(f"✅ {ilan_name}: {copied_count} fotoğraf kopyalandı")
    return True

def main():
    print("=" * 60)
    print("GALERİ GÜNCELLEME SCRIPT'İ")
    print("=" * 60)
    print()
    
    if not GALERI_SOURCE.exists():
        print("❌ GaleriGorselleri klasörü bulunamadı!")
        return
    
    updated_count = 0
    for i in range(1, 9):  # ilan-1 to ilan-8
        if update_gallery(i):
            updated_count += 1
    
    print()
    print("=" * 60)
    print(f"✨ Tamamlandı! {updated_count} ilan galerisi güncellendi.")
    print("=" * 60)

if __name__ == "__main__":
    main()
