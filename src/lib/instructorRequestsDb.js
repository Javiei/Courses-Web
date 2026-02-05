
/**
 * Mock Database Service for Instructor Requests
 * Uses localStorage to simulate a database table 'instructor_requests'
 */

const STORAGE_KEY = 'instructor_requests';

// Helper to simulate network delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getStorage = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

const setStorage = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const createInstructorRequestsTable = async () => {
  // In a real DB this would be SQL. Here we just ensure the array exists.
  if (!localStorage.getItem(STORAGE_KEY)) {
    setStorage([]);
  }
  return true;
};

export const submitInstructorRequest = async ({ userId, fullName, email, experience, motivation, termsAccepted }) => {
  await delay(800); // Simulate network
  
  const requests = getStorage();
  
  // Check if pending request already exists
  const existing = requests.find(r => r.userId === userId && r.status === 'pending');
  if (existing) {
    throw new Error('Ya tienes una solicitud pendiente.');
  }

  const newRequest = {
    id: crypto.randomUUID(),
    userId,
    fullName,
    email,
    experience,
    motivation,
    termsAccepted,
    status: 'pending', // pending, approved, rejected
    createdAt: new Date().toISOString(),
    approvedAt: null,
    approvedBy: null,
    rejectionReason: null
  };

  requests.push(newRequest);
  setStorage(requests);
  
  return newRequest;
};

export const getInstructorRequests = async ({ status, dateRange } = {}) => {
  await delay(600);
  let requests = getStorage();

  if (status && status !== 'all') {
    requests = requests.filter(r => r.status === status);
  }

  // Sort by date desc
  return requests.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

export const getInstructorRequestById = async (requestId) => {
  await delay(300);
  const requests = getStorage();
  const request = requests.find(r => r.id === requestId);
  if (!request) throw new Error('Solicitud no encontrada');
  return request;
};

export const approveInstructorRequest = async (requestId, adminId) => {
  await delay(800);
  const requests = getStorage();
  const index = requests.findIndex(r => r.id === requestId);
  
  if (index === -1) throw new Error('Solicitud no encontrada');
  
  const request = requests[index];
  if (request.status !== 'pending') throw new Error('La solicitud no está pendiente');

  const updatedRequest = {
    ...request,
    status: 'approved',
    approvedAt: new Date().toISOString(),
    approvedBy: adminId
  };

  requests[index] = updatedRequest;
  setStorage(requests);

  // MOCK: Update the user's role in "database" (localStorage 'mockUsers' or 'mockUser' session)
  // This is a bit tricky in frontend-only, we try to update the 'mockUser' if it matches
  try {
    // Update active session if it matches (for immediate effect if same browser)
    const currentUser = JSON.parse(localStorage.getItem('mockUser') || '{}');
    if (currentUser.id === request.userId) {
      if (!currentUser.roles) currentUser.roles = ['student'];
      if (!currentUser.roles.includes('instructor')) {
        currentUser.roles.push('instructor');
        currentUser.role = 'instructor'; // Set primary role
        localStorage.setItem('mockUser', JSON.stringify(currentUser));
      }
    }
  } catch (e) {
    console.error("Error updating user role mock", e);
  }

  return updatedRequest;
};

export const rejectInstructorRequest = async (requestId, adminId, rejectionReason) => {
  await delay(800);
  const requests = getStorage();
  const index = requests.findIndex(r => r.id === requestId);
  
  if (index === -1) throw new Error('Solicitud no encontrada');

  const request = requests[index];
  if (request.status !== 'pending') throw new Error('La solicitud no está pendiente');

  const updatedRequest = {
    ...request,
    status: 'rejected',
    rejectionReason,
    processedAt: new Date().toISOString(),
    processedBy: adminId
  };

  requests[index] = updatedRequest;
  setStorage(requests);
  
  return updatedRequest;
};
