import React from 'react';
import {Map, GeolocateControl, Marker} from '@vis.gl/react-maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import './App.css'

function App() {

  return (
    <>
      <Map
      initialViewState={{
        longitude: -46.731071,
        latitude: -23.558372,
        zoom: 20,
        pitch: 60
      }}
      mapStyle='https://tiles.openfreemap.org/styles/liberty'
  >
    <GeolocateControl/>
    <Marker id="bienio" longitude={-46.7262} latitude={-23.5607}>
      </Marker>
  </Map>
    </>
  )
}

export default App