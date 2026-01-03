interface jumbotronProps{
    title: string;
    paragraph: string;
}

export const CustomJumbotron = ({title, paragraph}: jumbotronProps) => {
  return (
    <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="text-gray-600">{paragraph}</p>
        </div>
  )
}
