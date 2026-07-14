import os
from PIL import Image

def check_transparency(filepath):
    try:
        img = Image.open(filepath)
        if img.mode in ('RGBA', 'LA') or (img.mode == 'P' and 'transparency' in img.info):
            # Check if any pixel actually has an alpha value < 255
            img = img.convert("RGBA")
            alpha = img.getchannel('A')
            extrema = alpha.getextrema()
            if extrema[0] < 255:
                print(f"{filepath} HAS transparency (min alpha: {extrema[0]})")
                return True
        print(f"{filepath} does NOT have transparency")
        return False
    except Exception as e:
        print(f"Error checking {filepath}: {e}")
        return False

if __name__ == '__main__':
    images_dir = r"c:\Users\John Lester\Desktop\flowershop\public\images"
    check_transparency(os.path.join(images_dir, "cart.webp"))
