import {setPage,setLimit} from '../features/hotels/hotelSlice';

function Pagination({page,limit,count}) {
    const page = useSelector((state)=>state.hotels.page);
    const limit = useSelector((state)=>state.hotels.limit);
    const count = useSelector((state)=>state.hotels.count);

    const totalpg = Math.ceil(count/limit);
    const pages = [];
    for(let i = 1;i<=totalpg;i++){
        pages.push(i);
    }
    return (<div>
        <div className='pagination'>
            {pages.map((pg,index)=>(<button key={index} onClick={()=>Dispatch(setPage(pg))}>{pg}</button>))}
        </div>
        <div className='limit'>
            <label htmlFor='limit'>Limit:</label>
            <select id='limit' value={limit} onChange={(e)=>Dispatch(setLimit(Number(e.target.value)))}>
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
            </select>
        </div>
    </div>
    )

}
export default Pagination;