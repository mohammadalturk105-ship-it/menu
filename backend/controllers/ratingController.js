const db = require("../config/db");
const [avgRating, setAvgRating] = useState(0);

exports.addRating = (req, res) => {
  const { menu_item_id, rating } = req.body;
  const userId = req.user.id;
useEffect(() => {
  fetch(http://localhost:5000/api/ratings/${item.id})
    .then(res => res.json())
    .then(data => setAvgRating(Number(data.avg).toFixed(1)));
}, [item.id]);

  db.query(
    "INSERT INTO ratings (user_id, menu_item_id, rating) VALUES (?, ?, ?)",
    [userId, menu_item_id, rating],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Rating saved" });
    }
  );
};

exports.getAverageRating = (req, res) => {
  const menuId = req.params.menuId;

  db.query(
    "SELECT IFNULL(AVG(rating),0) AS avg FROM ratings WHERE menu_item_id=?",
    [menuId],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows[0]);
    }
  )
};