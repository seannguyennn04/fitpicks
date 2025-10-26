from clothingpiece import ClothingPiece

# This will be the data that gets populated
clothing_pieces = []

# Create 20 shirts
for i in range(1, 21):
    piece = ClothingPiece(
        clothing_type="shirt",
        image_url=f"https://placehold.co/360x360?text=Shirt+{i}",
        product_url=f"https://example.com/products/shirt-{i}"
    )
    clothing_pieces.append(piece)

# Create 20 sweaters
for i in range(1, 21):
    piece = ClothingPiece(
        clothing_type="sweater",
        image_url=f"https://placehold.co/360x360?text=Sweater+{i}",
        product_url=f"https://example.com/products/sweater-{i}"
    )
    clothing_pieces.append(piece)

# Create 10 shoes
for i in range(1, 11):
    piece = ClothingPiece(
        clothing_type="shoes",
        image_url=f"https://placehold.co/360x360?text=Shoes+{i}",
        product_url=f"https://example.com/products/shoes-{i}"
    )
    clothing_pieces.append(piece)

# Create 10 pants
for i in range(1, 11):
    piece = ClothingPiece(
        clothing_type="pants",
        image_url=f"https://placehold.co/360x360?text=Pants+{i}",
        product_url=f"https://example.com/products/pants-{i}"
    )
    clothing_pieces.append(piece)

# Save to JSON file
import json

data = [piece.to_dict() for piece in clothing_pieces]

with open('clothing_data.json', 'w') as f:
    json.dump(data, f, indent=2)

print(f"Created {len(clothing_pieces)} clothing pieces:")
print(f"  - {sum(1 for p in clothing_pieces if p.clothing_type == 'shirt')} shirts")
print(f"  - {sum(1 for p in clothing_pieces if p.clothing_type == 'sweater')} sweaters")
print(f"  - {sum(1 for p in clothing_pieces if p.clothing_type == 'shoes')} shoes")
print(f"  - {sum(1 for p in clothing_pieces if p.clothing_type == 'pants')} pants")
print("\nData saved to clothing_data.json")
