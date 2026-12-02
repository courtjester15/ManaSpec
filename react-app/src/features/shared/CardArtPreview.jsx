import { useEffect, useState } from "react";
import { getSingleScryfallId } from "../../domain/assetIdentity.js";
import { fetchCard } from "../../services/scryfall.js";
import { Modal } from "./ui.jsx";

function previewImage(card) {
  const images = card.image_uris || card.card_faces?.[0]?.image_uris;
  return images?.normal || images?.large || images?.png || images?.small || "";
}

export function CardArtPreview({ item, onClose }) {
  const id = getSingleScryfallId(item);
  const [image, setImage] = useState(() => previewImage(item) || (id ? null : ""));

  useEffect(() => {
    if (previewImage(item) || !id) return;
    const controller = new AbortController();
    fetchCard(id, controller.signal)
      .then(card => setImage(previewImage(card)))
      .catch(() => {
        if (!controller.signal.aborted) setImage("");
      });
    return () => controller.abort();
  }, [item, id]);

  return <Modal open title={item.name} onClose={onClose}>
    {image
      ? <img className="react-card-art-image" src={image} alt={item.name} onError={() => setImage("")} />
      : <p className="muted" role="status">{image === null ? "Loading card image…" : "Card image unavailable."}</p>}
  </Modal>;
}
