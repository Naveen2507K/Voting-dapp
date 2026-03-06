module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",
      port: 7545,        // Ganache GUI default port
      network_id: "5777",   // Match any network id
    },
    ganache_cli: {
      host: "127.0.0.1",
      port: 8545,        // Ganache CLI default port
      network_id: "*",
    }
  },
  compilers: {
    solc: {
      version: "0.8.0",
    }
  }
};