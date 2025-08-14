// import React, { useState } from "react";
// import axios from "axios";

// const ImageGenerator = () => {
//   const [description, setDescription] = useState("");
//   const [images, setImages] = useState([]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post("/api/image_generations", {
//         description,
//       });
//       setImages(response.data.generated_images);
//     } catch (error) {
//       console.error("Error generating images:", error);
//     }
//   };

// //   const response=fetch('https://backend.craiyon.com/generate')
// //   console.log(response)

//   return (
//     <div>
//       <h1>Text to Image Generator</h1>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           placeholder="Enter image description"
//         />
//         <button type="submit">Generate Images</button>
//       </form>
//       <div className="image-grid">
//         {images.map((image, index) => (
//           <img key={index} src={image.url} alt={`Generated ${index + 1}`} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ImageGenerator;
