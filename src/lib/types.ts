export interface RSVP {
  id: string
  name: string
  num_people: number
  status: 'confirmed' | 'declined'
  created_at: string
}
