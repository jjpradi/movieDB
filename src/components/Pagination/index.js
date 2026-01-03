import {Component} from 'react'

import ApiContext from '../../context/ApiContext'

let y = []
for (let i = 1; i <= 10; i++) {
  y.push(i)
}
class Pagination extends Component {
  state = {no: 1, rowList: y}

  render() {
    const {rowList} = this.state
    return (
      <ApiContext.Consumer>
        {value => {
          const {pageNo, changePageNo} = value

          const onNext = () => {
            this.setState(
              prevState => ({
                no: prevState.no + 1,
              }),
              this.getMovies,
            )
          }

          const onPrev = () => {
            this.setState(prevState => ({
              no: prevState.no - 1,
            }))
          }

          const onNumber = event => {
            changePageNo(event.target.value)
          }

          const prevRow = () => {
            const {rowList} = this.state

            let b = []

            for (
              i = parseInt(rowList[rowList.length - 1]);
              i <= parseInt(rowList[rowList.length] + 10);
              i++
            ) {
              console.log(i)

              b.push(i)
            }

            console.log(b)
            this.setState({
              rowList: b,
            })
          }
          const nextRow = () => {
            const {rowList} = this.state
            console.log('nextRow')
            console.log(rowList)

            let b = []
            console.log(parseInt(rowList[rowList.length - 1]))
            console.log(rowList[rowList.length])
            console.log(parseInt(parseInt(rowList[rowList.length]) + 10))
            for (
              let i = parseInt(rowList[rowList.length - 1]) + 1;
              i <= parseInt(parseInt(rowList[rowList.length - 1]) + 10);
              i++
            ) {
              console.log(i)

              b.push(i)
            }

            console.log(b)
            this.setState({
              rowList: b,
            })
          }

          return (
            <div className="pagination">
              <button onClick={onPrev}>Next</button>
              <button onClick={prevRow}>"[[["</button>
              <ul className="number-row">
                {rowList.map(e => (
                  <button value={e} onClick={onNumber}>
                    {e}
                  </button>
                ))}
              </ul>
              <button onClick={nextRow}> "]]]" </button>
              <button onClick={onNext}>Next</button>
            </div>
          )
        }}
      </ApiContext.Consumer>
    )
  }
}

export default Pagination
