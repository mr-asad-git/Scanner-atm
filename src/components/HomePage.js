import React, { useState } from "react";
import QRScanner from "../components/QRScanner"; // ✅ only use your component
import CardSection from "./CardSection";

export default function HomePage() {
  const [scannedData, setScannedData] = useState("");

  const handleDetected = (code) => {
    setScannedData(code);
    alert(`Scanned Code: ${code}`); // shows popup on scan
  };

  return (
    <div>
      <div className="hero-section ">
        <div className="top-hero flex justify-evenly mt-[6rem] ">
          <div className="home-heading w-[55%] ">
            <h1 className="text-[2rem] font-bold font-[Abel]  ">
              We provide you with a secure and reliable service
            </h1>
            <p className="font-[Abel] text-justify">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime dolore reprehenderit odit accusamus? Quasi libero perferendis non. Consectetur fugit maxime illum cum velit ducimus explicabo numquam error libero tenetur. Vitae pariatur dignissimos itaque necessitatibus sint, similique quas est dolore facere dolor tenetur quidem inventore maiores? Nesciunt, alias reiciendis! Recusandae autem doloribus reiciendis odio nihil labore iste veritatis minus tempore consequatur exercitationem nulla mollitia perspiciatis fugit sit ipsa dignissimos dolor blanditiis eveniet necessitatibus hic, beatae facilis rerum? Sunt repellat nesciunt cupiditate illo blanditiis quod sit sint quibusdam assumenda? Iure consequatur mollitia dolorum quasi architecto quisquam praesentium nemo quas excepturi omnis maiores, repellendus dolores tenetur corrupti assumenda? Distinctio doloremque atque voluptatem laborum, sit beatae pariatur unde nostrum consectetur odio quos quaerat ut. Vero consequuntur quos, porro perferendis totam qui eius voluptate commodi tempora officia.
            </p>
          </div>

        {/* ✅ Scanner Section */}
            <div className="hero-QR bg-white p-4 rounded-xl shadow-md cursor-pointer">
              <div style={{ textAlign: "center", padding: 20 }}>
                <h2>QR / Barcode Scanner</h2>
                <QRScanner onDetected={handleDetected} />
                  {scannedData && (
                <p style={{ marginTop: 20, fontSize: "18px" }}>
                  Last Scan: <strong>{scannedData}</strong>
                </p>
              )}
            </div>
            <p className="text-center mt-2 font-[Abel]">Scan to Sign Up</p>
          </div>
        </div>
        <CardSection />
      </div>
    </div>
  );
}
