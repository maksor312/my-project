import React, { useEffect, useState } from 'react';
import { getInterns, updateIntern } from './api';
import { useAuth } from '../AuthContext';
import { getAssignedInterns } from './api';
import '../App.css';

const OverviewSenior = () => {
  const [interns, setInterns] = useState([]);
  const { user } = useAuth();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedIntern, setSelectedIntern] = useState(null);

  useEffect(() => {
    fetchInterns();
     const intervalId = setInterval(fetchInterns, 5000);
     return () => clearInterval(intervalId);
  }, []);

  const fetchInterns = async () => {
    try {
      const data = await getInterns();
      setInterns(data);
    } catch (err) {
      console.error('Error fetching interns:', err.message);
    }
  };

    const handleEdit = (intern) => {
      setSelectedIntern(intern);
      setIsEditModalOpen(true);
   };
    const handleEditSubmit = async (e) => {
      e.preventDefault();
      try {
        const updatedIntern = {
          ...selectedIntern,
          name: selectedIntern.name,
          status: selectedIntern.status,
          responsiblePerson: selectedIntern.responsiblePerson,
          tags: selectedIntern.tags,
          startDate: selectedIntern.startDate,
          duration: selectedIntern.duration,
          email: selectedIntern.email,
        };
        await updateIntern(selectedIntern.id, updatedIntern);
        setInterns(interns.map((i) => (i.id === selectedIntern.id ? updatedIntern : i)));
  
        setIsEditModalOpen(false);
      } catch (err) {
        console.error('Error updating intern:', err.message);
      }
    };

  return (
    <div className="overview-container">
      <ul className="intern-list-senior">
        {interns.map((intern) => (
          <li key={intern.id} className="intern-item">
            <strong>{intern.name}</strong>
            <p>Start day: {intern.startDate} <br></br>Responsible: {intern.responsiblePerson}</p>
            <div className="btns">
            <button className="btn" onClick={() => setSelectedIntern(intern)}>Details</button>
            <button className="btn" onClick={() => handleEdit(intern)}>Edit</button>
            </div>
          </li>
        ))}
      </ul>
      
      {selectedIntern && !isEditModalOpen && (
        <div className="modal-overlay" onClick={() => setSelectedIntern(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Applicant Details</h3>
            <p><strong>Name:</strong> {selectedIntern.name}</p>
            <p><strong>Status:</strong> {selectedIntern.status}</p>
            <p><strong>Responsible:</strong> {selectedIntern.responsiblePerson}</p>
            <p><strong>Tags:</strong> {selectedIntern.tags}</p>
            <p><strong>E-mail:</strong> {selectedIntern.email}</p>
            <a
              className="intern-email"
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(selectedIntern.email)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Email
            </a>
            <p><strong>Start Date:</strong> {selectedIntern.startDate}</p>
            <p><strong>Duration:</strong> {selectedIntern.duration}</p>
            <div className="modal-actions">
              <button onClick={() => setSelectedIntern(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {isEditModalOpen && (
        <div className="modal-overlay">
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Edit Intern</h3>
            <form onSubmit={handleEditSubmit}>
              {['name', 'status', 'responsiblePerson', 'tags', 'email'].map((field) => (
                <input
                  key={field}
                  type="text"
                  placeholder={field}
                  value={selectedIntern[field]}
                  onChange={(e) => setSelectedIntern({ ...selectedIntern, [field]: e.target.value })}
                  required
                />
              ))}
              <input
                type="date"
                value={selectedIntern.startDate}
                onChange={(e) => setSelectedIntern({ ...selectedIntern, startDate: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Duration"
                value={selectedIntern.duration}
                onChange={(e) => setSelectedIntern({ ...selectedIntern, duration: parseInt(e.target.value) || 0 })}
                required
              />
              <div className="modal-actions">
                <button type="submit">Save</button>
                <button type="button" onClick={() => setIsEditModalOpen(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default OverviewSenior;