"use client"
import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
// Fix default marker icons for bundlers (Next.js / Webpack)
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

// Ensure Leaflet's default icon URLs are set (prevents missing marker images)
delete (L.Icon.Default as any).prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x.src ?? (markerIcon2x as unknown as string),
  iconUrl: markerIcon.src ?? (markerIcon as unknown as string),
  shadowUrl: markerShadow.src ?? (markerShadow as unknown as string),
})

type LatLng = { lat: number; lng: number }

type Props = {
  cities: string[]
  center?: LatLng | null
  zoom?: number
  height?: string
}

export function CoverageMap({ cities, center, zoom = 6, height = '320px' }: Props) {
  if (!center) {
    return (
      <div className="bg-white border border-stone rounded-lg p-6 text-center">
        <div className="text-sm text-charcoal-light/80">Map preview not available</div>
      </div>
    )
  }

  return (
    <div className="bg-white border border-stone rounded-lg overflow-hidden">
      <MapContainer center={[center.lat, center.lng]} zoom={zoom} style={{ height, width: '100%' }} scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[center.lat, center.lng]}>
          <Popup>
            <div className="text-sm font-medium">{cities.length > 0 ? `${cities.slice(0, 6).join(', ')}${cities.length > 6 ? '…' : ''}` : 'Coverage area'}</div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}

export default CoverageMap
