export const FARMER_MAP_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15712211.3!2d106.6!3d15.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31157a4dec9f1c37%3A0x67db233b8a364ef0!2zVmlldG5hbQ!5e0!3m2!1svi!2svn!4v1710000000000!5m2!1svi!2svn";

export const TRACKING_MAP_URL = "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d501822!2d106.1!3d10.45!2m3!1f45!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x31a0882151%3A0x3f9b2e3c2d1a5e5f!2zQ%E1%BA%A7n+Th%C6%A1!3m2!1d10.0452!2d105.7469!4m5!1s0x317529292e8d3dd1%3A0xf15f5aad773c112b!2zVFAuIEhDTQ!3m2!1d10.8231!2d106.6297!5e1!3m2!1svi!2svn!4v1710000000000!5m2!1svi!2svn";

// Under Satellite view / 3D tracking tilt for the transport vehicle page: we replace 5e1 for Satellite or standard road overlays based on selection
export const SATELLITE_TRACKING_MAP_URL = "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d501822!2d106.1!3d10.45!2m3!1f45!2f45!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x31a0882151%3A0x3f9b2e3c2d1a5e5f!2zQ%E1%BA%A7n+Th%C6%A1!3m2!1d10.0452!2d105.7469!4m5!1s0x317529292e8d3dd1%3A0xf15f5aad773c112b!2zVFAuIEhDTQ!3m2!1d10.8231!2d106.6297!5e1!3m2!1svi!2svn!4v1710000000000!5m2!1svi!2svn";

export const ORDER_DETAIL_MAP_URL = "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d501000!2d106.0!3d10.6!2m3!1f45!2f30!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x31a0459a47add3c5%3A0x1!2zQW4gR2lhbmc!3m2!1d10.5216!2d105.1259!4m5!1s0x3174d19f01000001%3A0x2!2zQsOsbmggRMaw%C6%A1bmc!3m2!1d10.9804!2d106.6519!5e1!3m2!1svi!2svn!4v1710000000000!5m2!1svi!2svn";

interface MapComponentProps {
  src: string;
  height?: string | number;
}

export default function MapComponent({ src, height = "100%" }: MapComponentProps) {
  return (
    <div id="map-embed-wrapper" style={{ position: 'relative', width: '100%', height }}>
      <iframe
        id="google-map-iframe"
        src={src}
        width="100%"
        height="100%"
        style={{ border: 0, borderRadius: '12px' }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Google Map Clean Agriculture"
      />
    </div>
  );
}
