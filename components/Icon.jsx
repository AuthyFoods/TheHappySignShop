import {
  Layers, Users, Truck, BadgeCheck, CircleDot, Mouse, Magnet, Crown, Zap, Boxes, Rocket,
  CloudUpload, Image as ImageIcon, Printer, PackageCheck, ArrowRight, ArrowUpRight, Menu, X,
  ChevronDown, ChevronLeft, ChevronRight, Star, Mail, Phone, MapPin, Check, Sparkles,
  ShieldCheck, Quote, Gift, Briefcase, Award, Home, ShoppingBag, Palette, Info, Headset,
} from "lucide-react";

const MAP = {
  Layers, Users, Truck, BadgeCheck, CircleDot, Mouse, Magnet, Crown, Zap, Boxes, Rocket,
  CloudUpload, ImageIcon, Printer, PackageCheck, ArrowRight, ArrowUpRight, Menu, X,
  ChevronDown, ChevronLeft, ChevronRight, Star, Mail, Phone, MapPin, Check, Sparkles,
  ShieldCheck, Quote, Gift, Briefcase, Award, Home, ShoppingBag, Palette, Info, Headset,
};

export default function Icon({ name, ...props }) {
  const C = MAP[name];
  return C ? <C aria-hidden="true" {...props} /> : null;
}
