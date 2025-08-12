"use client";

import dynamic from "next/dynamic";
const Map = dynamic(() => import("../../../components/Map"), { ssr: false });
import MapScriptLoader from "../../../components/MapScriptLoader";

export default function MapWrapper(props: any) {
  return <>
    <MapScriptLoader />
    <Map {...props} />
  </>;
}
