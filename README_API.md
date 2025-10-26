# FitPick Flask Backend API

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run the Flask server:
```bash
python app.py
```

The API will be running at `http://localhost:5000`

## API Endpoints

### 1. Create Clothing Piece (POST /api/clothing-pieces)

Create a clothing piece by providing a type, image URL, and product URL.

**Request Body:**
```json
{
  "type": "shirt",
  "image_url": "https://example.com/image.jpg",
  "product_url": "https://example.com/product"
}
```

**Response:**
```json
{
  "message": "Clothing piece created successfully",
  "piece": {
    "type": "shirt",
    "image_url": "https://example.com/image.jpg",
    "product_url": "https://example.com/product"
  }
}
```

### 2. Upload Image (POST /api/upload)

Upload an image file along with a clothing type.

**Form Data:**
- `file`: image file
- `type`: clothing type (e.g., "shirt", "pants")

**Response:**
```json
{
  "message": "File uploaded successfully",
  "image_url": "/uploads/image.jpg",
  "piece": {
    "type": "shirt",
    "image_url": "/uploads/image.jpg",
    "product_url": ""
  }
}
```

### 3. Get All Clothing Pieces (GET /api/clothing-pieces)

Returns all clothing pieces stored in the system.

**Response:**
```json
[
  {
    "type": "shirt",
    "image_url": "https://example.com/image.jpg",
    "product_url": "https://example.com/product"
  }
]
```

### 4. Get Clothing by Type (GET /api/clothing-pieces/<type>)

Returns clothing pieces filtered by type (shirt, sweater, pants, shoes).

**Example:** `GET /api/clothing-pieces/shirt`

### 5. Delete Clothing Piece (DELETE /api/clothing-pieces/<index>)

Deletes a clothing piece by its index in the list.

## Usage Examples

### Python Example:
```python
import requests

# Create a clothing piece
data = {
    "type": "shirt",
    "image_url": "https://example.com/shirt.jpg",
    "product_url": "https://store.com/product/123"
}
response = requests.post("http://localhost:5000/api/clothing-pieces", json=data)
print(response.json())

# Upload an image
files = {'file': open('shirt.jpg', 'rb')}
data = {'type': 'shirt'}
response = requests.post("http://localhost:5000/api/upload", files=files, data=data)
print(response.json())
```

### JavaScript Example:
```javascript
// Create a clothing piece
fetch('http://localhost:5000/api/clothing-pieces', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        type: 'shirt',
        image_url: 'https://example.com/shirt.jpg',
        product_url: 'https://store.com/product/123'
    })
})
.then(res => res.json())
.then(data => console.log(data));
```
