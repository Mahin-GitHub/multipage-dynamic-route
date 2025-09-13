import React, { useEffect, useState, useTransition } from 'react'
import { getCountryData } from '../api/postApi';
import Loader from '../Components/UI/Loader';
import CountryCard from '../Components/Layout/CountryCard';
import SearchFilter from './SearchFilter';

const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState();
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryData();
      setCountries(res.data);

    })
  }, []);

  if (isPending) return <Loader />

  const searchCountry = (country) => {
    if (search) {
      return country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return country;
  }

  const filterRegion = (country) => {
    if (filter === "all") return country;
    return country.region === filter;
  };

  // Here is the main logic 
  const filterCountries = countries.filter(
    (country) => searchCountry(country) && filterRegion(country)
  );

  console.log(search, filter);

  return (
    <section className='country-section'>
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        countries={countries}
        setCountries={setCountries}
      />
      <ul className='grid grid-four-cols'>
        {
          filterCountries.map((country, index) => {
            return (
              <div key={index}>
                <CountryCard country={country} />
              </div>
            )
          })
        }
      </ul>

    </section>
  )
}

export default Country