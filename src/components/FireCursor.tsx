import AnimatedCursor from "react-animated-cursor";

const FireCursor = () => {
  return (
    <AnimatedCursor
      innerSize={14}
      outerSize={45}
      color="255, 69, 0"
      outerAlpha={0.35}
      innerScale={0.8}
      outerScale={3}
      trailingSpeed={8}
      outerStyle={{
        background:
          "radial-gradient(circle, rgba(255,140,0,0.8) 0%, rgba(255,69,0,0.2) 70%, transparent 100%)",
        boxShadow:
          "0 0 25px rgba(255,100,0,0.9), 0 0 60px rgba(255,50,0,0.6)",
      }}
      innerStyle={{
        backgroundColor: "#ff6600",
        boxShadow: "0 0 15px #ff3300",
      }}
      clickables={[
        "a",
        "button",
        ".link",
      ]}
    />
  );
};

export default FireCursor;