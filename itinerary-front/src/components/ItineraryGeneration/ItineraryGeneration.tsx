import React, { useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../../api";

interface Props {
  fetchTripInfo: () => void;
  setPdfUrlBoolean: React.Dispatch<React.SetStateAction<boolean>>;
  loading: Boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

function ItineraryGeneration({
  fetchTripInfo,
  setPdfUrlBoolean,
  loading,
  setLoading,
}: Props) {
  const navigate = useNavigate();
  let params = useParams();
  const trip_id = params.trip_id;
  const viewer_div = useRef<HTMLDivElement>(null);

  //   useEffect(() => {WebViewer({path: 'lib', initialDoc})}, [])

  const fetchTripInformation = async () => {
    try {
      console.log("starting...");
      setLoading(true);
      const response = await api.get(`/trip/${trip_id}`);
      const pdf_resposne = await api.post(
        `/generate-itinerary/${trip_id}`,
        response.data
      );
      console.log(pdf_resposne);
      fetchTripInfo();
      setPdfUrlBoolean(true);
    } catch (error) {
      console.error(`Cannot fetch trip information: ${error}`);
    }
  };

  // useEffect(()=>{
  //   loading &&
  // }, [loading])

  return (
    <div>
      <button onClick={fetchTripInformation} className="button">
        Generate Itinerary
      </button>
      <div className="webviewer" ref={viewer_div}></div>
    </div>
  );
}

export default ItineraryGeneration;
