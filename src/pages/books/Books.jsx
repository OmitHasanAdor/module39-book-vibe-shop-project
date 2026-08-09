import React, { useContext } from 'react';
import { BookContext } from '../../context/Context';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListedReadList from '../../listedBooks/ListedReadList';
import ListedWishList from '../../listedBooks/ListedWishList';

const Books = () => {
    const {readBook,wishList} =useContext(BookContext)
    console.log(wishList,readBook)
    return (
        <div className=' max-w-[85%] mx-auto'>

             <Tabs>
    <TabList>
      <Tab>Read List</Tab>
      <Tab>Wish List</Tab>
    </TabList>

    <TabPanel>
     <ListedReadList></ListedReadList>
    </TabPanel>
    <TabPanel>
      <ListedWishList></ListedWishList>
    </TabPanel>
  </Tabs>

        </div>
    );
};

export default Books;