export const generateRandomEmail = (): string => {
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 7);
  return `qa_auto_${timestamp}_${randomStr}@testqa.com`;
};

export const testUsers = {
  validUser: {
    name: 'Automation Tester',
    password: 'SecurePassword123!',
    day: '15',
    month: '1',
    year: '1995',
    firstName: 'Alex',
    lastName: 'Morgan',
    company: 'QA Innovators Inc.',
    address1: '456 Testing Boulevard, Suite 100',
    address2: 'Floor 4',
    country: 'United States',
    state: 'California',
    city: 'San Francisco',
    zipcode: '94105',
    mobileNumber: '+14155552671'
  },
  existingUser: {
    email: 'existing_user_registered@testqa.com',
    password: 'Password123!'
  },
  invalidUser: {
    email: 'nonexistent_user_9999@testqa.com',
    password: 'WrongPassword999!'
  }
};

export const paymentData = {
  nameOnCard: 'Alex Morgan',
  cardNumber: '4242424242424242',
  cvc: '789',
  expiryMonth: '12',
  expiryYear: '2028'
};

export const searchQueries = {
  validProduct: 'Dress',
  specificProduct: 'Blue Top',
  invalidProduct: 'NonExistentProductXYZ123'
};

export const contactFormData = {
  name: 'Alex Morgan',
  email: 'contact_tester@testqa.com',
  subject: 'Order Status Query',
  message: 'Hello, this is an automated regression test query regarding shipping SLA.'
};
