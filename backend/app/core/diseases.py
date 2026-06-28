DISEASE_CLASSES = [
    "Apple___Apple_scab",
    "Apple___Black_rot",
    "Apple___Cedar_apple_rust",
    "Apple___healthy",
    "Blueberry___healthy",
    "Cherry_(including_sour)___Powdery_mildew",
    "Cherry_(including_sour)___healthy",
    "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot",
    "Corn_(maize)___Common_rust_",
    "Corn_(maize)___Northern_Leaf_Blight",
    "Corn_(maize)___healthy",
    "Grape___Black_rot",
    "Grape___Esca_(Black_Measles)",
    "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)",
    "Grape___healthy",
    "Orange___Haunglongbing_(Citrus_greening)",
    "Peach___Bacterial_spot",
    "Peach___healthy",
    "Pepper,_bell___Bacterial_spot",
    "Pepper,_bell___healthy",
    "Potato___Early_blight",
    "Potato___Late_blight",
    "Potato___healthy",
    "Raspberry___healthy",
    "Soybean___healthy",
    "Squash___Powdery_mildew",
    "Strawberry___Leaf_scorch",
    "Strawberry___healthy",
    "Tomato___Bacterial_spot",
    "Tomato___Early_blight",
    "Tomato___Late_blight",
    "Tomato___Leaf_Mold",
    "Tomato___Septoria_leaf_spot",
    "Tomato___Spider_mites Two-spotted_spider_mite",
    "Tomato___Target_Spot",
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
    "Tomato___Tomato_mosaic_virus",
    "Tomato___healthy",
]

TREATMENTS = {
    "Apple___Apple_scab": {
        "disease_name": "Apple Scab",
        "severity": "medium",
        "description": "Fungal disease causing dark, scabby lesions on leaves and fruit.",
        "organic_remedy": "Neem oil spray (2% solution) har 7-10 din mein lagao. Affected pattiyaan hatao.",
        "chemical_treatment": "Mancozeb ya Captan fungicide use karo. Label instructions follow karo.",
        "prevention": "Proper pruning karo air circulation ke liye. Fallen leaves hatao.",
        "hindi": "Yeh ek fungal bimari hai. Neem oil spray bahut effective hai."
    },
    "Apple___Black_rot": {
        "disease_name": "Apple Black Rot",
        "severity": "high",
        "description": "Fungal disease causing dark rotting of fruit and leaf spots.",
        "organic_remedy": "Copper-based fungicide use karo. Infected fruits immediately hatao.",
        "chemical_treatment": "Thiophanate-methyl ya Captan fungicide apply karo.",
        "prevention": "Dead wood prune karo. Fallen fruit dispose karo properly.",
        "hindi": "Yeh serious bimari hai. Turant infected hisse hatao."
    },
    "Tomato___Early_blight": {
        "disease_name": "Tomato Early Blight",
        "severity": "medium",
        "description": "Fungal disease with dark spots with concentric rings on lower leaves.",
        "organic_remedy": "Baking soda solution (1 tsp per liter) spray karo. Neem oil bhi kaam karta hai.",
        "chemical_treatment": "Chlorothalonil ya Mancozeb fungicide use karo.",
        "prevention": "Mulching karo. Overhead irrigation avoid karo. Crop rotation karo.",
        "hindi": "Tomato ki common bimari. Neeche se upar failti hai."
    },
    "Tomato___Late_blight": {
        "disease_name": "Tomato Late Blight",
        "severity": "high",
        "description": "Destructive disease causing dark water-soaked lesions. Can destroy entire crop.",
        "organic_remedy": "Copper sulfate spray karo immediately. Affected plants isolate karo.",
        "chemical_treatment": "Metalaxyl ya Cymoxanil fungicide urgently apply karo.",
        "prevention": "Resistant varieties use karo. Proper spacing maintain karo.",
        "hindi": "Bahut khatarnak bimari! Poori fasal barbaad ho sakti hai. Turant action lo."
    },
    "Potato___Early_blight": {
        "disease_name": "Potato Early Blight",
        "severity": "medium",
        "description": "Fungal spots on leaves, can reduce yield significantly.",
        "organic_remedy": "Neem oil + copper soap spray effective hai.",
        "chemical_treatment": "Mancozeb fungicide har 7-14 din mein apply karo.",
        "prevention": "Certified seed use karo. Proper crop rotation karo.",
        "hindi": "Aalu ki bimari. Samay pe ilaj se fasal bachti hai."
    },
    "Potato___Late_blight": {
        "disease_name": "Potato Late Blight",
        "severity": "high",
        "description": "Highly destructive water mold causing rapid plant death.",
        "organic_remedy": "Copper-based fungicide immediately apply karo.",
        "chemical_treatment": "Metalaxyl + Mancozeb combination use karo.",
        "prevention": "Well-drained soil use karo. Avoid overhead watering.",
        "hindi": "Aalu ki sabse khatarnak bimari. Immediate action zaroori hai."
    },
    "Corn_(maize)___Common_rust_": {
        "disease_name": "Corn Common Rust",
        "severity": "medium",
        "description": "Orange-red pustules on both leaf surfaces.",
        "organic_remedy": "Neem oil spray karo. Affected leaves hatao.",
        "chemical_treatment": "Triazole fungicide apply karo.",
        "prevention": "Resistant hybrid varieties use karo.",
        "hindi": "Makka ki bimari. Rust colored dabbe patte pe dikhte hain."
    },
    "Grape___Black_rot": {
        "disease_name": "Grape Black Rot",
        "severity": "high",
        "description": "Fungal disease causing shriveled, mummified berries.",
        "organic_remedy": "Copper fungicide spray karo. Affected fruits immediately remove karo.",
        "chemical_treatment": "Myclobutanil ya Mancozeb use karo.",
        "prevention": "Good air circulation maintain karo. Mummified fruit hatao.",
        "hindi": "Angoor ki serious bimari. Fal bilkul kharab ho jaate hain."
    },
    "Tomato___Bacterial_spot": {
        "disease_name": "Tomato Bacterial Spot",
        "severity": "medium",
        "description": "Water-soaked spots that turn dark brown on leaves and fruit.",
        "organic_remedy": "Copper-based bactericide spray karo. Affected pattiyaan hatao.",
        "chemical_treatment": "Copper hydroxide + Mancozeb combination use karo.",
        "prevention": "Certified disease-free seed use karo. Avoid working in wet conditions.",
        "hindi": "Bacteria se hone wali bimari. Paani me kaam karne se failti hai."
    },
    "Squash___Powdery_mildew": {
        "disease_name": "Squash Powdery Mildew",
        "severity": "low",
        "description": "White powdery coating on leaves and stems.",
        "organic_remedy": "Baking soda + water spray (1 tbsp per liter) bahut effective hai. Neem oil bhi kaam karta hai.",
        "chemical_treatment": "Sulfur-based fungicide ya Potassium bicarbonate use karo.",
        "prevention": "Proper spacing rakhein. Resistant varieties prefer karein.",
        "hindi": "Patte par safed powder jaisa dikhta hai. Gharelu upay bhi kaam karte hain."
    },
}

DEFAULT_TREATMENT = {
    "disease_name": "Unknown Disease",
    "severity": "unknown",
    "description": "Disease identified. Please consult a local agricultural expert.",
    "organic_remedy": "Neem oil spray try karo as a general remedy.",
    "chemical_treatment": "Local agricultural expert se consult karo.",
    "prevention": "Proper sanitation aur crop rotation maintain karo.",
    "hindi": "Kisi local krishi expert se salah lo."
}

HEALTHY_INFO = {
    "disease_name": "Healthy Plant",
    "severity": "none",
    "description": "Plant bilkul healthy hai! Koi bimari nahi hai.",
    "organic_remedy": "Kuch karne ki zaroorat nahi. Plant achha hai!",
    "chemical_treatment": "Koi treatment needed nahi.",
    "prevention": "Regular monitoring jaari rakho. Proper watering aur nutrition do.",
    "hindi": "Badhaai ho! Aapka paudha bilkul theek hai."
}

def get_treatment(disease_class: str) -> dict:
    if "healthy" in disease_class.lower():
        return HEALTHY_INFO
    return TREATMENTS.get(disease_class, DEFAULT_TREATMENT)
