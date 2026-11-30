export class Course {
  constructor(
    public id: number,
    public title: string,
    public author: string,
    public logo: string,
    public keywords: string[],
  ) {}
}
