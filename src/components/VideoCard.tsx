import { FC } from 'react';
import { MediaAttachment } from '../types';

interface VideoCardProps {
  media: MediaAttachment;
}

const VideoCard: FC<VideoCardProps> = ({ media }) => {
  return (
    <div className="video-card">
      <div className="video-frame">
        <iframe
          src={media.url}
          title={media.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="video-meta">
        <h4>{media.title}</h4>
        {media.description ? <p>{media.description}</p> : null}
      </div>
    </div>
  );
};

export default VideoCard;
