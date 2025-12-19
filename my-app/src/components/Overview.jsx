import React, { useEffect, useState } from 'react';
import { getInterns, deleteIntern, addIntern, updateIntern } from './api';
import '../App.css';

const Overview = () => {
  const [interns, setInterns] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedIntern, setSelectedIntern] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [newIntern, setNewIntern] = useState({
    name: '',
    status: '',
    responsiblePerson: '',
    tags: '',
    duration: '',
    startDate: '',
    email: '',
  });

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

  const handleDelete = async (id) => {
    try {
      await deleteIntern(id);
      setInterns(interns.filter((intern) => intern.id !== id));
    } catch (err) {
      console.error('Error deleting intern:', err.message);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setResumeFile(file);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const added = await addIntern(newIntern);
      setInterns([...interns, { ...newIntern, id: added.id }]);
      setNewIntern({
        name: '',
        status: '',
        responsiblePerson: '',
        tags: '',
        duration: '',
        startDate: '',
        email: '',
      });
      setResumeFile(null);
      setIsAddModalOpen(false);
    } catch (err) {
      console.error('Error adding intern:', err.message);
    }
  };

  const handleEdit = (intern) => {
    setResumeFile(null);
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
      <h2>Overview</h2>
      <button className="add-intern-button" onClick={() => setIsAddModalOpen(true)}>
        New Applicant
      </button>
      <ul className="intern-list">
        {interns.map((intern) => (
          <li key={intern.id} className="intern-item">
            <strong>{intern.name}</strong>
            <p>Start day: {intern.startDate}</p>
            <p>Responsible: {intern.responsiblePerson}</p>
            <button onClick={() => handleDelete(intern.id)}>Delete</button>
            <button onClick={() => setSelectedIntern(intern)}>Details</button>
            <button onClick={() => handleEdit(intern)}>Edit</button>
            <a
              className="intern-email"
              href={
                `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(intern.responsiblePerson)}&su=Praktikant%20information%20
${encodeURIComponent(intern.name)}&body=Sehr%20geehrte%20Herr%20
%0AIch schreibe über einen neuen Praktikanten.%0AStatus: 
${encodeURIComponent(intern.status)}.%0AVerantwortliche Person: 
${encodeURIComponent(intern.responsiblePerson)}.%0A%0AMit freundlichen Grußen.`
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              Email to responsible
            </a>
          </li>
        ))}
      </ul>
      {isAddModalOpen && (
        <div className="modal-overlay">
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Add new applicant</h3>
            <form onSubmit={handleAdd}>
              {['name', 'status', 'responsiblePerson', 'tags', 'email'].map((field) => (
                <input
                  key={field}
                  type="text"
                  placeholder={field}
                  value={newIntern[field]}
                  onChange={(e) => setNewIntern({ ...newIntern, [field]: e.target.value })}
                  required
                />
              ))}
              <input
                type="date"
                value={newIntern.startDate}
                onChange={(e) => setNewIntern({ ...newIntern, startDate: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Duration"
                value={newIntern.duration}
                onChange={(e) => setNewIntern({ ...newIntern, duration: parseInt(e.target.value) || 0 })}
                required
              />
              <input type="file" accept=".pdf" onChange={handleFileUpload} />
            {resumeFile && (
              <div className="resume-preview">
                <p><strong>Uploaded:</strong> {resumeFile.name}</p>
                {resumeFile.type === 'application/pdf' && (
                  <embed
                    src={URL.createObjectURL(resumeFile)}
                    width="100%"
                    height="400px"
                    type="application/pdf"
                  />
                )}
              </div>
            )}
              <div className="modal-actions">
                <button type="submit">Add</button>
                <button type="button" onClick={() => setIsAddModalOpen(false)}>Close</button>
              </div>
            </form>
          </div>
        </div>
      )}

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
              <input type="file" accept=".pdf" onChange={handleFileUpload} />

            {resumeFile && (
              <div className="resume-preview">
                <p><strong>Uploaded:</strong> {resumeFile.name}</p>
                {resumeFile.type === 'application/pdf' && (
                  <embed
                    src={URL.createObjectURL(resumeFile)}
                    width="100%"
                    height="400px"
                    type="application/pdf"
                  />
                )}
              </div>
            )}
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
export default Overview;