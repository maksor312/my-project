const BASE_URL = 'http://10.113.32.90:3001/api/interns';

export const getInterns = async () => {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error('Error getting interns');
  return await response.json();
};

export const addIntern = async (intern) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(intern),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Error adding intern');
  }
  return await response.json();
};

export const deleteIntern = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Error deleting intern');
};

export const updateIntern = async (id, updatedData) => {
  const response = await fetch(`http://10.113.32.90:3001/api/interns/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Error updating intern");
  }
  console.log(`Updating intern at: http://10.113.32.90:3001/api/interns/${id}`);
  return await response.json();
};

export const login = async (email, password) => {
  try {
    const response = await fetch('http://10.113.32.90:3001/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok && data.success) {
      return { success: true, user: data.user };
    } else {
      return { success: false, message: data.message || 'Invalid credentials' };
    }
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, message: 'Connection error. Please try again.' };
  }
};
