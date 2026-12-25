const path = require("path");
const express = require("express");
const adminRoutes = require("./routes/admin");
const shopRoutes = require("./routes/shop");
const bodyParser = require("body-parser");
const rootDir = require("./util/path");
const app = express();

app.use(bodyParser.urlencoded({ extended: false })); // extended: false is for it to be able to parse non-default features
app.use(express.static(path.join(__dirname, "public"))); // render files statically

app.use("/admin", adminRoutes);
app.use(shopRoutes);

app.use((req, res, next) => {
  res.status(404).sendFile(path.join(rootDir, "views", "404.html"));
});

app.listen(3000);
