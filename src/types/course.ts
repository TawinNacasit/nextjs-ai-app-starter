export interface Course {
  id: number;
  title: string;
  picture: string;
  detail: string;
}

export interface CourseResponse {
  data: Course[];
}
