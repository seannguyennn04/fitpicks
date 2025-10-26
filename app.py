from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
from werkzeug.utils import secure_filename
from clothingpiece import ClothingPiece
import json
import shutil

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Create upload directory if it doesn't exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

for filename in os.listdir(UPLOAD_FOLDER):
    file_path = os.path.join(UPLOAD_FOLDER, filename)
    try:
        if os.path.isfile(file_path) or os.path.islink(file_path):
            os.unlink(file_path)
        elif os.path.isdir(file_path):
            shutil.rmtree(file_path)
    except Exception as e:
        print(f"Failed to delete {file_path}. Reason: {e}")

# Store clothing pieces in memory (could be replaced with database)
clothing_pieces = []


def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS



@app.route('/')
def hello():
    return jsonify({"message": "FitPick API is running!"})


@app.route('/api/clothing-pieces', methods=['GET'])
def get_clothing_pieces():
    """Get all clothing pieces"""
    return jsonify([piece.to_dict() for piece in clothing_pieces])


@app.route('/api/clothing-pieces', methods=['POST'])
def create_clothing_piece():
    """Create a new clothing piece from uploaded image or URLs"""
    try:
        data = request.get_json()
        
        # Get the type of clothing
        clothing_type = data.get('type', '').lower()
        
        # Get URLs
        image_url = data.get('image_url', '')
        product_url = data.get('product_url', '')
        
        # Validate that all required fields are provided
        if not clothing_type:
            return jsonify({"error": "Type is required"}), 400
        
        if not image_url:
            return jsonify({"error": "Image URL is required"}), 400
        
        # Create the clothing piece object
        piece = ClothingPiece(
            clothing_type=clothing_type,
            image_url=image_url,
            product_url=product_url
        )
        
        clothing_pieces.append(piece)
        
        return jsonify({
            "message": "Clothing piece created successfully",
            "piece": piece.to_dict()
        }), 201
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/api/upload', methods=['POST'])
def upload_file():
    """Upload an image file"""
    try:
        if 'file' not in request.files:
            return jsonify({"error": "No file provided"}), 400
        
        file = request.files['file']
        clothing_type = request.form.get('type', 'all').lower()
        
        if file.filename == '':
            return jsonify({"error": "No file selected"}), 400
        
        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            file.save(filepath)
            
            # Create URL to access the uploaded file
            image_url = f"/uploads/{filename}"
            
            # Create clothing piece with the uploaded image
            piece = ClothingPiece(
                clothing_type=clothing_type,
                image_url=image_url,
                product_url=""  # Can be empty or set later
            )
            
            clothing_pieces.append(piece)
            
            return jsonify({
                "message": "File uploaded successfully",
                "image_url": image_url,
                "piece": piece.to_dict()
            }), 201
        
        return jsonify({"error": "File type not allowed"}), 400
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/api/clothing-pieces/<string:clothing_type>', methods=['GET'])
def get_clothing_by_type(clothing_type):
    """Get clothing pieces by type"""
    filtered_pieces = [
        piece for piece in clothing_pieces 
        if piece.clothing_type.lower() == clothing_type.lower()
    ]
    return jsonify([piece.to_dict() for piece in filtered_pieces])


@app.route('/uploads/<filename>')
def uploaded_file(filename):
    """Serve uploaded files"""
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)


@app.route('/api/clothing-pieces/<int:index>', methods=['DELETE'])
def delete_clothing_piece(index):
    """Delete a clothing piece by index"""
    try:
        if 0 <= index < len(clothing_pieces):
            deleted = clothing_pieces.pop(index)
            return jsonify({
                "message": "Clothing piece deleted",
                "piece": deleted.to_dict()
            }), 200
        return jsonify({"error": "Index out of range"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == '__main__':
    print("Starting FitPick API server...")
    print("Upload folder:", app.config['UPLOAD_FOLDER'])
    app.run(debug=True, port=5000)
