// Mock authentication service for development
const MOCK_USERS = [
  {
    id: 1,
    email: 'admin@example.com',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    role: 'ADMIN'
  },
  {
    id: 2,
    email: 'manager@example.com',
    password: 'manager123',
    firstName: 'Network',
    lastName: 'Manager',
    role: 'NETWORK_MANAGER'
  }
];

let registeredUsers = [...MOCK_USERS];

export const mockLogin = (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = registeredUsers.find(u => u.email === email && u.password === password);
      if (user) {
        const { password, ...userWithoutPassword } = user;
        resolve({
          data: {
            accessToken: 'mock-access-token-' + Date.now(),
            user: userWithoutPassword
          }
        });
      } else {
        reject({
          response: {
            data: {
              message: 'Invalid email or password'
            }
          }
        });
      }
    }, 500);
  });
};

export const mockRegister = (userData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const existingUser = registeredUsers.find(u => u.email === userData.email);
      if (existingUser) {
        reject({
          response: {
            data: {
              message: 'Email already exists'
            }
          }
        });
      } else {
        const newUser = {
          id: registeredUsers.length + 1,
          ...userData
        };
        registeredUsers.push(newUser);
        const { password, ...userWithoutPassword } = newUser;
        resolve({
          data: {
            message: 'Registration successful',
            user: userWithoutPassword
          }
        });
      }
    }, 500);
  });
};

export const mockGetCurrentUser = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        resolve({ data: JSON.parse(storedUser) });
      } else {
        resolve({ data: null });
      }
    }, 300);
  });
};