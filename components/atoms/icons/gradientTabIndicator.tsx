import { LinearGradient } from "expo-linear-gradient";
import { View } from "react-native";

const GradientTabIndicator = (props: any) => {
  console.log(props.state.routes[props.state.index].name);
  const activeTab = props.state.routes[props.state.index].name;
  return (
    <View
      style={[
        {
          flex: 1,
          paddingTop: "10%",
          paddingHorizontal: 16,
          //   paddingLeft: activeTab === "index" ? 16 : 0,
          //   paddingRight: activeTab === "index" ? 0 : 16,
          width: "50%",
          alignSelf: activeTab === "index" ? "flex-start" : "flex-end",
        },
        props.style,
      ]}
    >
      <LinearGradient
        colors={["#007BFF", "#8A2BE2"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ flex: 1 }}
      />
    </View>
  );
};
export default GradientTabIndicator;
