import { useState } from "react";
import { getRecommendations } from "./api";
import "./App.css";


function App() {
const [preference, setPreference] = useState("");
const [movies, setMovies] = useState([]);


const handleSubmit = async (e) => {
e.preventDefault();
const res = await getRecommendations(preference);
setMovies(res.data.movies);
};


return (
<div className="container">
<h1>🎬 Movie Recommendation App</h1>
<form onSubmit={handleSubmit}>
<input
type="text"
placeholder="e.g. action movies with strong female lead"
value={preference}
onChange={(e) => setPreference(e.target.value)}
required
/>
<button type="submit">Recommend</button>
</form>


<ul>
{movies.map((movie, index) => (
<li key={index}>{movie}</li>
))}
</ul>
</div>
);
}


export default App;