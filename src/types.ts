/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LocationInfo {
  name: string;
  address: string;
  phone: string;
  phoneRaw: string;
  hours: {
    days: string;
    time: string;
  }[];
  mapEmbedUrl: string;
  mapDirectionsUrl: string;
  isNew?: boolean;
}

export interface ReviewItem {
  author: string;
  rating: number;
  text: string;
  source: string;
  date: string;
  isImplantSpecific?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  features: string[];
}

export interface BookingFormState {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  service: string;
  message: string;
}
