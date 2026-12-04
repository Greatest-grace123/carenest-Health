
const API_URL = "http://127.0.0.1:8000";

export async function getPatients() {
  const response = await fetch(`${API_URL}/api/patients`);

  if (!response.ok) {
    throw new Error("Could not retrieve patient records");
  }

  return response.json();
}

export async function createPatient(patientData) {
  const response = await fetch(`${API_URL}/api/patients`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(patientData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Patient registration failed");
  }

  return response.json();
}
