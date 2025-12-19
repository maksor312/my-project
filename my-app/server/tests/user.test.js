const request = require('supertest');
const app = require('../server');
const db = require('../db');

describe('API works right', () => {
    it('returns OK on GET /', async () => {
    const response = await request(app).get('/api/users');
    expect(response.statusCode).toBe(200);
})
    it('Senior gets the list of Praktikants', async () => {
        const response = await request(app).get('/api/users');

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    })
});

describe('POST /api/interns — add praktikant HR', () => {
  it('HR can add new praktikant', async () => {
    const newIntern = {
        name: 'Test', 
        status: 'Praktikant', 
        responsiblePerson: 'Testperson', 
        tags: '...', 
        email: 'testadd@example.com', 
        startDate: '2025-05-05', 
        duration: 2, 
        assigned_to: 2 
    }

    const response = await request(app)
    .post('/api/interns')
    .send(newIntern)

    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
    });
  });

  it('returns 400 with incorrect data', async () => {
    const response = await request(app)
      .post('/api/interns')
      .send({ name: '' });

    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('error');
  });
  
  describe('DELETE /api/interns/:id — delete intern', () => {
  let internId;

  beforeAll(async () => {
    const newIntern = {
      name: 'Test',
      status: 'Praktikant',
      responsiblePerson: 'TEST',
      tags: 'delete-test',
      email: 'delete@example.com',
      startDate: '2025-06-01',
      duration: 2,
      assigned_to: 2
    };

    const response = await request(app)
      .post('/api/interns')
      .send(newIntern);

    internId = response.body.id;
  });

  it('Succesfully deletes intern', async () => {
    const response = await request(app)
      .delete(`/api/interns/${internId}`);

    expect(response.statusCode).toBe(200);
  });
});

describe('POST /api/login', () => {
  it('login succes', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ email: 'sorokinmaxim1@gmail.com', password: '2811777' });

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('user');
    expect(response.body.user).toHaveProperty('role');
  });

  it('error wrong password', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ email: 'sorokinmaxim1@gmail.com', password: 'wrongpass' });

    expect(response.statusCode).toBe(401);
  });
});

describe('PUT /api/interns/:id — edit praktikant', () => {
  let internId;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/interns')
      .send({
        name: 'Edit Me',
        status: 'Test',
        responsiblePerson: 'HR',
        tags: 'edit-tag',
        email: `edit_${Date.now()}@example.com`,
        startDate: '2025-06-01',
        duration: 1,
        assigned_to: 2
      });

    internId = res.body.id;
  });

  it('Succesfully edited intern', async () => {
    const updatedData = {
      name: 'Updated Name',
      status: 'Updated Status',
      responsiblePerson: 'Updated HR',
      tags: 'updated-tag',
      email: `updated_${Date.now()}@example.com`,
      startDate: '2025-07-01',
      duration: 3,
      assigned_to: 2
    };

    const res = await request(app)
      .put(`/api/interns/${internId}`)
      .send(updatedData);

    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe(updatedData.name);
    expect(res.body.status).toBe(updatedData.status);
    expect(res.body.duration).toBe(updatedData.duration);
  });

  it('returns 400 with incorrect data', async () => {
    const res = await request(app)
      .put(`/api/interns/${internId}`)
      .send({ duration: -5 });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});