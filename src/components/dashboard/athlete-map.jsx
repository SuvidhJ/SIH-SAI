// components/dashboard/athlete-map.tsx
'use client'

import { useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MapPin, Users, TrendingUp } from 'lucide-react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'

// You'll need to add your Mapbox token
mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN

export default function AthleteMap({ selectedState }) {
  const mapContainer = useRef(null)
  const map = useRef(null)

  useEffect(() => {
    if (map.current) return

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [78.9629, 20.5937], // India center
      zoom: 4
    })

    // Add athlete density heatmap
    map.current.on('load', () => {
      // Add heatmap layer
      map.current.addSource('athletes', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: generateAthletePoints()
        }
      })

      map.current.addLayer({
        id: 'athletes-heat',
        type: 'heatmap',
        source: 'athletes',
        paint: {
          'heatmap-weight': ['get', 'density'],
          'heatmap-intensity': 1,
          'heatmap-color': [
            'interpolate',
            ['linear'],
            ['heatmap-density'],
            0, 'rgba(255,237,213,0)',
            0.2, 'rgba(254,215,144,0.8)',
            0.4, 'rgba(253,174,97,0.8)',
            0.6, 'rgba(253,141,60,0.8)',
            0.8, 'rgba(240,59,32,0.8)',
            1, 'rgba(189,0,38,0.8)'
          ],
          'heatmap-radius': 30
        }
      })

      // Add cluster layer
      map.current.addLayer({
        id: 'athletes-point',
        type: 'circle',
        source: 'athletes',
        paint: {
          'circle-radius': 8,
          'circle-color': '#ff6b35',
          'circle-opacity': 0.6
        }
      })
    })

    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [])

  // Generate sample athlete points
  function generateAthletePoints() {
    const points = []
    const cities = [
      { coords: [72.8777, 19.0760], density: 0.9 }, // Mumbai
      { coords: [77.1025, 28.7041], density: 0.8 }, // Delhi
      { coords: [77.5946, 12.9716], density: 0.7 }, // Bangalore
      { coords: [80.2707, 13.0827], density: 0.6 }, // Chennai
      { coords: [88.3639, 22.5726], density: 0.7 }, // Kolkata
      { coords: [78.4867, 17.3850], density: 0.5 }, // Hyderabad
      { coords: [73.8567, 18.5204], density: 0.6 }, // Pune
      { coords: [72.5714, 23.0225], density: 0.4 }, // Ahmedabad
    ]

    cities.forEach(city => {
      // Add main point
      points.push({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: city.coords
        },
        properties: {
          density: city.density
        }
      })

      // Add surrounding points
      for (let i = 0; i < 20; i++) {
        points.push({
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [
              city.coords[0] + (Math.random() - 0.5) * 2,
              city.coords[1] + (Math.random() - 0.5) * 2
            ]
          },
          properties: {
            density: Math.random() * city.density
          }
        })
      }
    })

    return points
  }

  return (
    <Card className="h-[500px]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-orange-600" />
            Athlete Distribution
          </CardTitle>
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full" />
              <span className="text-gray-600">High Density</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-200 rounded-full" />
              <span className="text-gray-600">Low Density</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div ref={mapContainer} className="h-[420px] rounded-b-lg" />
      </CardContent>
    </Card>
  )
}