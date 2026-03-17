const React = require("react");

function createHost(name) {
  return function HostComponent(props) {
    return React.createElement(name, props, props.children);
  };
}

module.exports = {
  Pressable: createHost("Pressable"),
  Text: createHost("Text"),
  View: createHost("View"),
  SafeAreaView: createHost("SafeAreaView"),
  ScrollView: createHost("ScrollView"),
  StyleSheet: {
    create: (styles) => styles
  }
};
