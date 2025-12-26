import { useState } from "react";

function Form() {
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState([]);
  const [hobbies, setHobbies] = useState([]);
  const [role, setRole] = useState([]);

  function onHobbiesToggle(event) {
    const targetValue = event.target.value;

    const isChecked = event.target.checked;

    if (!isChecked) {
      setHobbies((prev) => {
        return prev.filter((item) => {
          if (item == targetValue) return false;
          else return true;
        });
      });
    } else {
      setHobbies((prev) => {
        return [...prev, targetValue];
      });
    }
  }
  return (
    <form>
      <div>
        <label>
          Username:
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          First Name:
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          Last Name:
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>Gender:</label>
        <input
          type="radio"
          name="gender"
          value="male"
          onChange={(e) => setGender(e.target.value)}
        />{" "}
        Male
        <input
          type="radio"
          name="gender"
          value="female"
          onChange={(e) => setGender(e.target.value)}
        />{" "}
        Female
        <input
          type="radio"
          name="gender"
          value="other"
          onChange={(e) => setGender(e.target.value)}
        />{" "}
        Other
      </div>
      <div>
        <label>Hobbies</label>
        <input
          type="checkbox"
          name="hobby"
          value="Music"
          onChange={(e) => onHobbiesToggle(e)}
        />{" "}
        Music
        <input
          type="checkbox"
          name="hobby"
          value="Movies"
          onChange={(e) => onHobbiesToggle(e)}
        />{" "}
        Movies
        <input
          type="checkbox"
          name="hobby"
          value="Plastic Model"
          onChange={(e) => onHobbiesToggle(e)}
        />{" "}
        Plastic Model
      </div>
      <div>
        <label>Role:</label>
        <select onChange={(e) => setRole(e.target.value)}>
          <option disabled selected>
            Select role
          </option>
          <option value="General staff ">General staff </option>
          <option value="Developer">Developer</option>
          <option value="System Analyst ">System Analyst </option>
        </select>
      </div>
      <hr />
      <div>
        <h3>Preview:</h3>
        <p>Username: {username}</p>
        <p>First Name: {firstName}</p>
        <p>Last Name: {lastName}</p>
        <p>Gender: {gender}</p>
        <p>Hobbies: {hobbies.join(", ")}</p>
        <p>Role: {role}</p>
      </div>
    </form>
  );
}

export default Form;
