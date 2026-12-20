import { useEffect, useState } from "react"
import ListingsDetail from "./ListingDetail"
import { Link } from "react-router"
import { useVendibles } from "../hooks/useVendibles"
import { Card } from "@mui/material"

export default function Listings() {
  const { data, isPending, isError, error } = useVendibles()
  if (isPending) return <p>Loading...</p>
  if (isError) return <p>Whups, error: {error.message}</p>

  return (
    <div className="flex flex-col space-y-8">
      {data.results.map((v) => (
        <Card key={v.id} className="p-4">
          <Link to={`/listings/${v.id}`}>
            <h2>{v.title}</h2>
          </Link>
          <h3>{v.category}</h3>
          <h3>{v.price}</h3>
          <p>{v.description}</p>
        </Card >
      )
      )
      }
    </div>
  )
}
