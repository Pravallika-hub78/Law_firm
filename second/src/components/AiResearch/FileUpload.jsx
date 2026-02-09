export default function FileUpload({ setDocId }) {
  const uploadFile = async (e) => {
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    const res = await fetch("http://localhost:5000/api/ai/upload", {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    setDocId(data.docId);
    alert("Document uploaded successfully");
  };

  return (
    <input
      type="file"
      accept=".pdf,.docx,.txt"
      onChange={uploadFile}
    />
  );
}
