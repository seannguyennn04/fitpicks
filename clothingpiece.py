class ClothingPiece:
    """Represents a clothing piece with type, image URL, and product URL"""
    
    def __init__(self, clothing_type, image_url, product_url=""):
        """
        Initialize a clothing piece object
        
        Args:
            clothing_type (str): Type of clothing (e.g., 'shirt', 'sweater', 'pants', 'shoes')
            image_url (str): URL to the image of the clothing piece
            product_url (str): URL to the product page (optional, defaults to empty string)
        """
        self.clothing_type = clothing_type
        self.image_url = image_url
        self.product_url = product_url
        
    def to_dict(self):
        """Convert the clothing piece to a dictionary"""
        return {
            'type': self.clothing_type,
            'image_url': self.image_url,
            'product_url': self.product_url
        }
    
    def __repr__(self):
        return f"ClothingPiece(type={self.clothing_type}, image={self.image_url[:50]}...)"
    
    def __str__(self):
        return f"{self.clothing_type}: {self.image_url}"
