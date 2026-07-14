import os
from PIL import Image
try:
    from rembg import remove
    USE_REMBG = True
except ImportError:
    USE_REMBG = False

def process_image(filepath, output_path):
    print(f"Processing {filepath}...")
    try:
        if USE_REMBG:
            # Use rembg for high-quality ML background removal
            with open(filepath, 'rb') as i:
                input_data = i.read()
                
            output_data = remove(input_data)
            
            with open(output_path, 'wb') as o:
                o.write(output_data)
            print(f"Successfully processed {filepath} with rembg.")
        else:
            # Fallback to Pillow corner pixel transparency if rembg fails to load
            img = Image.open(filepath).convert("RGBA")
            data = img.getdata()
            bg_color = data[0] # Top left pixel
            
            new_data = []
            for item in data:
                # If pixel matches bg_color (with small tolerance), make it transparent
                if (abs(item[0] - bg_color[0]) < 15 and 
                    abs(item[1] - bg_color[1]) < 15 and 
                    abs(item[2] - bg_color[2]) < 15):
                    new_data.append((255, 255, 255, 0))
                else:
                    new_data.append(item)
                    
            img.putdata(new_data)
            img.save(output_path, "PNG")
            print(f"Successfully processed {filepath} with Pillow.")
            
    except Exception as e:
        print(f"Error processing {filepath}: {e}")

if __name__ == '__main__':
    images_dir = r"c:\Users\John Lester\Desktop\flowershop\public\images"
    
    icons = [
        ("icons8-search.gif", "icons8-search-transparent.png"),
        ("wishlist.avif", "wishlist-transparent.png"),
        ("shoppingcart.avif", "shoppingcart-transparent.png")
    ]
    
    for in_name, out_name in icons:
        in_path = os.path.join(images_dir, in_name)
        out_path = os.path.join(images_dir, out_name)
        if os.path.exists(in_path):
            process_image(in_path, out_path)
        else:
            print(f"File not found: {in_path}")
