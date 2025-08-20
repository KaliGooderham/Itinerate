import React from "react";

interface Props {
  pdf_url: string;
}

function ViewPDF({ pdf_url }: Props) {
  return (
    // <iframe
    //   src={pdf_url}
    //   width="100%"
    //   height="800px"
    //   title="Itinerary PDF"
    //   style={{ border: "none" }}
    // />
    <iframe src={pdf_url} sandbox="allow-popups-to-escape-sandbox" />
  );
}

export default ViewPDF;
