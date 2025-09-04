import WooCommerceRestApi from "@woocommerce/woocommerce-rest-api";

const api = new WooCommerceRestApi({
  url: "https://graphixtent.com/devonjenkin/",
  consumerKey: "ck_dddf926f1321739bb7ea9bc591ad544d20c690e8",
  consumerSecret: "cs_0beaabadae33fabd42b504c3cafd9b6ffb7d2280",
  version: "wc/v3"
});

export default api;
