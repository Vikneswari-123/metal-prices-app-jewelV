export const fetchMetalPrice = async (metal) => {
  await new Promise((res) => setTimeout(res, 1000));

  return {
    name: metal,
    price: Math.random() * 10000,
    open: Math.random() * 9000,
    close: Math.random() * 9500,
    timestamp: new Date().toISOString(),
  };
};