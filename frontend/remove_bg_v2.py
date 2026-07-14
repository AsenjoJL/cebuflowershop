import os
from PIL import Image

def get_most_common_border_color(img):
    width, height = img.size
    pixels = img.load()
    border_pixels = []
    
    # Sample edges
    for x in range(width):
        border_pixels.append(pixels[x, 0])
        border_pixels.append(pixels[x, height-1])
    for y in range(height):
        border_pixels.append(pixels[0, y])
        border_pixels.append(pixels[width-1, y])
        
    # Count colors
    color_counts = {}
    for p in border_pixels:
        if isinstance(p, int): # Handle grayscale/indexed
            p = (p, p, p, 255)
        elif len(p) == 3:
            p = (p[0], p[1], p[2], 255)
        
        color = (p[0], p[1], p[2])
        color_counts[color] = color_counts.get(color, 0) + 1
        
    most_common = max(color_counts, key=color_counts.get)
    return most_common

def process_image(filepath, output_path):
    print(f"Processing {filepath}...")
    try:
        img = Image.open(filepath).convert("RGBA")
        width, height = img.size
        data = list(img.getdata())
        
        bg_color = get_most_common_border_color(img)
        print(f"Detected background color: {bg_color}")
        
        new_data = []
        tolerance = 50  # Increased tolerance for compression artifacts
        
        for item in data:
            if (abs(item[0] - bg_color[0]) < tolerance and 
                abs(item[1] - bg_color[1]) < tolerance and 
                abs(item[2] - bg_color[2]) < tolerance):
                new_data.append((255, 255, 255, 0))
            else:
                new_data.append(item)
                
        img.putdata(new_data)
        img.save(output_path, "PNG")
        print(f"Successfully processed {filepath}")
        
    except Exception as e:
        print(f"Error processing {filepath}: {e}")

if __name__ == '__main__':
    images_dir = r"c:\Users\John Lester\Desktop\flowershop\public\images"
    
    icons = [
        ("shoppingcart.avif", "shoppingcart-transparent.png")
    ]
    
    for in_name, out_name in icons:
        in_path = os.path.join(images_dir, in_name)
        out_path = os.path.join(images_dir, out_name)
        if os.path.exists(in_path):
            process_image(in_path, out_path)
        else:
            print(f"File not found: {in_path}")
