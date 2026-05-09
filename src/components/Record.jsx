import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiUrl } from "../api";

export default function Record() {
  const [form, setForm] = useState({
    name: "",
    position: "",
    level: "",
  });
  const [isNew, setIsNew] = useState(true);
  const [recordId, setRecordId] = useState(null);
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      console.log("useEffect triggered, params.id:", params.id);
      
      // Set recordId from params
      if (params.id) {
        setRecordId(params.id);
        setIsNew(false);
        console.log("Setting recordId to:", params.id, "isNew to: false");
        
        try {
          const response = await fetch(apiUrl(`/record/${params.id}`));
          console.log("Fetch response status:", response.status);
          
          if (!response.ok) {
            const message = `An error has occurred: ${response.statusText}`;
            console.error(message);
            return;
          }
          const record = await response.json();
          console.log("Fetched record:", record);
          
          if (!record) {
            console.warn(`Record with id ${params.id} not found`);
            navigate("/");
            return;
          }
          setForm(record);
        } catch (error) {
          console.error("Error fetching record:", error);
        }
      } else {
        console.log("No params.id, this is a new record");
        setIsNew(true);
        setRecordId(null);
      }
    }
    fetchData();
  }, [params.id, navigate]);

  // These methods will update the state properties.
  function updateForm(value) {
    return setForm((prev) => {
      return { ...prev, ...value };
    });
  }

  // This function will handle the submission.
  async function onSubmit(e) {
    e.preventDefault();
    const person = { ...form };
    console.log("Form submitted:", person);
    console.log("Is new record?", isNew);
    console.log("Record ID:", recordId);
    try {
      let response;
      if (isNew) {
        // if we are adding a new record we will POST to /record.
        console.log("Sending POST to /record");
        response = await fetch(apiUrl("/record"), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(person),
        });
      } else {
        // if we are updating a record we will PATCH to /record/:id.
        console.log("Sending PATCH to /record/" + recordId);
        response = await fetch(apiUrl(`/record/${recordId}`), {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(person),
        });
      }

      console.log("Response status:", response.status);
      const responseData = await response.json();
      console.log("Response data:", responseData);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('A problem occurred adding or updating a record: ', error);
    } finally {
      setForm({ name: "", position: "", level: "" });
      navigate("/");
    }
  }

  // This following section will display the form that takes the input from the user.
  return (
    <div className="content">
      <h2 className="page-title">Create/Update Employee Record</h2>

      <form onSubmit={onSubmit} className="form-container">
        <div className="form-section">
          <div className="form-section-info">
            <h3>Employee Info</h3>
            <p>
              This information will be displayed publicly so be careful what you
              share.
            </p>
          </div>

          <div className="form-fields">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                name="name"
                id="name"
                placeholder="First Last"
                value={form.name}
                onChange={(e) => updateForm({ name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="position">Position</label>
              <input
                type="text"
                name="position"
                id="position"
                placeholder="Developer Advocate"
                value={form.position}
                onChange={(e) => updateForm({ position: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Level</label>
              <fieldset className="radio-group" aria-label="Level">
                <div className="radio-item">
                  <input
                    id="positionIntern"
                    name="positionOptions"
                    type="radio"
                    value="Intern"
                    checked={form.level === "Intern"}
                    onChange={(e) => updateForm({ level: e.target.value })}
                  />
                  <label htmlFor="positionIntern">Intern</label>
                </div>

                <div className="radio-item">
                  <input
                    id="positionJunior"
                    name="positionOptions"
                    type="radio"
                    value="Junior"
                    checked={form.level === "Junior"}
                    onChange={(e) => updateForm({ level: e.target.value })}
                  />
                  <label htmlFor="positionJunior">Junior</label>
                </div>

                <div className="radio-item">
                  <input
                    id="positionSenior"
                    name="positionOptions"
                    type="radio"
                    value="Senior"
                    checked={form.level === "Senior"}
                    onChange={(e) => updateForm({ level: e.target.value })}
                  />
                  <label htmlFor="positionSenior">Senior</label>
                </div>
              </fieldset>
            </div>
          </div>
        </div>

        <div className="form-divider">
          <button type="submit" className="btn-submit">
            Save Employee Record
          </button>
        </div>
      </form>
    </div>
  );
}