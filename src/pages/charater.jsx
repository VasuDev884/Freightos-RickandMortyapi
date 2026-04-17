import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCharacters } from "../redux/api";
import { nextPage, prevPage, setPage } from "../redux/reducer";
import Pagination from "./Pagination";
import "./character.css";

function Character() {
  const dispatch = useDispatch();

  const { characters, loading, error, page, totalPages } = useSelector(
    (state) => state.data
  );

  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    dispatch(fetchCharacters({ page, name, status }));
  }, [dispatch, page, name, status]);

  const handleNameChange = (e) => {
    setName(e.target.value);
    dispatch(setPage(1));
  };

  const handleStatusChange = (e) => {
    setStatus(e.target.value);
    dispatch(setPage(1));
  };

  return (
    <div className="character-page">
      <h1 className="title">Rick & Morty Characters</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by name"
          value={name}
          onChange={handleNameChange}
          className="filter-input"
        />

        <select
          value={status}
          onChange={handleStatusChange}
          className="filter-select"
        >
          <option value="">All</option>
          <option value="alive">Alive</option>
          <option value="dead">Dead</option>
          <option value="unknown">Unknown</option>
        </select>
      </div>

      {loading && <p className="message">Loading...</p>}
      {error && <p className="error-message">{error}</p>}

      {!loading && !error && characters?.length > 0 && (
        <>
          <div className="character-grid">
            {characters.map((char) => (
              <div className="character-card" key={char.id}>
                <img
                  src={char.image}
                  alt={char.name}
                  className="character-image"
                />

                <div className="character-content">
                  <h3 className="character-name">{char.name}</h3>
                  <p><strong>Status:</strong> {char.status}</p>
                  <p><strong>Species:</strong> {char.species}</p>
                  <p><strong>Type:</strong> {char.type || "Unknown"}</p>
                  <p><strong>Gender:</strong> {char.gender}</p>
                  <p><strong>Origin:</strong> {char.origin?.name}</p>
                  <p><strong>Location:</strong> {char.location?.name}</p>
                  <p><strong>Episodes:</strong> {char.episode?.length}</p>
                </div>
              </div>
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onNext={() => dispatch(nextPage())}
            onPrev={() => dispatch(prevPage())}
            onPageChange={(num) => dispatch(setPage(num))}
          />
        </>
      )}

      {!loading && !error && characters?.length === 0 && (
        <p className="message">No character found.</p>
      )}
    </div>
  );
}

export default Character;