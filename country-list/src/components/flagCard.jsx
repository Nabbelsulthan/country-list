import React, { useEffect, useState } from "react";
import "./flagCard.css";

const api = "https://xcountries-backend.labs.crio.do/all";


const Card = ({abbr ,name , flag}) => { return ( <div className="card"> <img className="card-img" src={flag} alt={`flag of ${abbr}`}/> <h2>{name}</h2> </div> ); }

export default function Countries() {
  const [countries, setCountries] = useState([]);

  const fetchCountries = async () => {

    try {
  const res = await fetch(api);
    const data = await res.json();
    setCountries(data);
    }
    catch(error) {
        console.error("Error fetching data: ", error);
    }
  
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  return (
    <div className="countries-card">
      {countries.map((item) => (
        <Card
          abbr={item.name}
          name={item.name}
          flag={item.flag}
        />
      ))}
    </div>
  );
}
