import { useEffect, useState } from "react"
import ListingsDetail from "./ListingDetail"
import { Link } from "react-router"
import { useVendibles } from "../hooks/useVendibles"

export default function Listings() {
  const { data, isPending, isError, error } = useVendibles()
  if (isPending) return <p>Loading...</p>
  if (isError) return <p>Whups, error: {error.message}</p>

  return (
    <div>
      {data.results.map((v) => (
        <div key={v.id}>
          <Link to={`/listings/${v.id}`}>
            <h2>{v.title}</h2>
          </Link>
          <h3>{v.category}</h3>
          <h3>{v.price}</h3>
          <p>{v.description}</p>
        </div>
      )
      )}
    </div>
  )
}
