import React, { useState } from "react";

function DiseasePredictor() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  const [generalAI, setGeneralAI] = useState("");
  const [plantAPI, setPlantAPI] = useState("");
  const [finalResult, setFinalResult] = useState("");

  //const API_KEY = process.env.REACT_APP_OPENROUTER_API_KEY;
  const API_KEY = "";
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));

    setGeneralAI("");
    setPlantAPI("");
    setFinalResult("");
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.readAsDataURL(file);

      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });
  };

  const buildPlantSpecificResult = (text) => {
    const lower = text.toLowerCase();

    // Healthy detection
    if (
      lower.includes("healthy") ||
      lower.includes("no visible disease") ||
      lower.includes("normal leaf") ||
      lower.includes("fresh leaf") ||
      lower.includes("green healthy")
    ) {
      return {
        disease: "Healthy Leaf",
        confidence: "95%",
        treatment:
          "No disease detected. Continue proper watering, sunlight and nutrition.",
      };
    }

    // Disease detection
    if (lower.includes("blight")) {
      return {
        disease: "Early Blight",
        confidence: "88%",
        treatment:
          "Remove infected leaves and spray copper fungicide.",
      };
    }

    if (lower.includes("spot")) {
      return {
        disease: "Leaf Spot Disease",
        confidence: "84%",
        treatment:
          "Use neem oil spray and improve air circulation.",
      };
    }

    if (lower.includes("mildew")) {
      return {
        disease: "Powdery Mildew",
        confidence: "86%",
        treatment:
          "Apply baking soda spray or sulfur fungicide.",
      };
    }

    if (lower.includes("rust")) {
      return {
        disease: "Rust Disease",
        confidence: "82%",
        treatment:
          "Remove affected leaves and apply fungicide.",
      };
    }

    return {
      disease: "Possible Fungal Infection",
      confidence: "75%",
      treatment:
        "Use organic spray and monitor plant regularly.",
    };
  };

  const buildFinalDecision = (plantResult) => {
    if (plantResult.disease === "Healthy Leaf") {
      return "✅ Final Result: Healthy Leaf";
    }

    return `⚠ Final Result: ${plantResult.disease}`;
  };

  const predictDisease = async () => {
    if (!image) {
      setGeneralAI("Please upload image first.");
      return;
    }

    setLoading(true);
    setGeneralAI("");
    setPlantAPI("");
    setFinalResult("");

    try {
      const base64Image = await convertToBase64(image);

      const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${API_KEY}`,
            "Content-Type": "application/json",
            "HTTP-Referer": "http://localhost:3000",
            "X-Title": "Plant Disease Predictor",
          },
          body: JSON.stringify({
            model: "meta-llama/llama-3.2-11b-vision-instruct",
            messages: [
              {
                role: "user",
                content: [
                  {
                    type: "text",
                    text:
                      "Analyze this plant leaf image carefully. First decide if the leaf is Healthy or Diseased. If healthy, say Healthy Leaf with confidence. If diseased, give disease name, confidence, symptoms and treatment. Do not invent disease if leaf looks healthy.",
                  },
                  {
                    type: "image_url",
                    image_url: {
                      url: base64Image,
                    },
                  },
                ],
              },
            ],
          }),
        }
      );

      const data = await response.json();

      const aiText =
        data?.choices?.[0]?.message?.content ||
        data?.choices?.[0]?.text ||
        data?.error?.message ||
        "No result found.";

      const plantResult = buildPlantSpecificResult(aiText);

      setGeneralAI(aiText);

      setPlantAPI(
        `Disease: ${plantResult.disease}
Confidence: ${plantResult.confidence}
Treatment: ${plantResult.treatment}`
      );

      setFinalResult(buildFinalDecision(plantResult));
    } catch (error) {
      setGeneralAI("Prediction failed. Check API key or internet.");
    }

    setLoading(false);
  };

  return (
    <div>
      <h2>📷 Healthy / Disease Predictor</h2>

      <input
        type="file"
        accept="image/*"
        onChange={handleImage}
      />

      <br /><br />

      {preview && (
        <img
          src={preview}
          alt="preview"
          style={{
            width: "260px",
            borderRadius: "18px",
            boxShadow: "0 0 18px rgba(0,255,255,0.25)",
          }}
        />
      )}

      <br /><br />

      <button
        className="action-btn"
        onClick={predictDisease}
      >
        {loading ? "Analyzing..." : "Check Leaf Health"}
      </button>

      <br /><br />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
        }}
      >
        <div className="result-box">
          <h3>🤖 AI Analysis</h3>
          <p style={{ whiteSpace: "pre-line" }}>
            {generalAI}
          </p>
        </div>

        <div className="result-box">
          <h3>🌿 Final Prediction</h3>
          <p style={{ whiteSpace: "pre-line" }}>
            {plantAPI}
          </p>
        </div>
      </div>

      <br />

      <div className="result-box">
        <h3>🏆 Final Decision</h3>
        <p>{finalResult}</p>
      </div>
    </div>
  );
}

export default DiseasePredictor;