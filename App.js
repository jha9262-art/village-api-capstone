import { useEffect, useState } from "react";

function App() {
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [subdistricts, setSubdistricts] = useState([]);
  const [villages, setVillages] = useState([]);
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);

  // 🔹 Load States
  useEffect(() => {
    fetch("/states")
      .then(res => res.json())
      .then(data => setStates(data));
  }, []);

  // 🔹 Load Districts
  const handleState = async (e) => {
    const code = e.target.value;
    const res = await fetch(`/districts/${code}`);
    const data = await res.json();
    setDistricts(data);
  };

  // 🔹 Load Subdistricts
  const handleDistrict = async (e) => {
    const code = e.target.value;
    const res = await fetch(`/subdistricts/${code}`);
    const data = await res.json();
    setSubdistricts(data);
  };

  // 🔹 Load Villages
  const handleSubdistrict = async (e) => {
    const code = e.target.value;
    const res = await fetch(`/villages/${code}`);
    const data = await res.json();
    setVillages(data);
  };

  // 🔹 Autocomplete
  const handleSearch = async (e) => {
    const val = e.target.value;
    setSearch(val);

    if (val.length > 2) {
      const res = await fetch(`/autocomplete?q=${val}`);
      const data = await res.json();
      setResults(data);
    } else {
      setResults([]);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🇮🇳 India Location Explorer</h2>

      {/* Dropdown Flow */}
      <select onChange={handleState}>
        <option>Select State</option>
        {states.map(s => (
          <option key={s.state_code} value={s.state_code}>
            {s.state_name}
          </option>
        ))}
      </select>

      <select onChange={handleDistrict}>
        <option>Select District</option>
        {districts.map(d => (
          <option key={d.district_code} value={d.district_code}>
            {d.district_name}
          </option>
        ))}
      </select>

      <select onChange={handleSubdistrict}>
        <option>Select Subdistrict</option>
        {subdistricts.map(sd => (
          <option key={sd.subdistrict_code} value={sd.subdistrict_code}>
            {sd.subdistrict_name}
          </option>
        ))}
      </select>

      <select>
        <option>Select Village</option>
        {villages.map(v => (
          <option key={v.village_code}>
            {v.village_name}
          </option>
        ))}
      </select>

      <hr />

      {/* 🔍 Search */}
      <h3>Search Village</h3>
      <input
        value={search}
        onChange={handleSearch}
        placeholder="Type village name..."
      />

      <ul>
        {results.map((r, i) => (
          <li key={i}>
            <b>{r.label}</b><br />
            {r.full_address}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;