# Assignment 2

**→ Preferred deadline: 11:59pm on Monday, 2/2/2026** <br/>
**→ Extension deadline: 11:59pm on Wednesday, 2/4/2026 (no submissions allowed after this)** <br/>
**→ Grading demo due: 11:59pm on Monday 2/16/2026**

The goal of this assignment is to use React Router to create a moderately complex, multi-page application based on simulated application data.

In addition to the application starter code you're provided with here, there's also a directory of simulated application data in `src/data/`.  This data is derived from the [Star Wars API](https://swapi.dev) (which is missing some movies, unfortunately) and represents typical data you might build a web application around.  The data is in JSON format (which can be directly `import`ed the way you would import something from a JS file) and is split into three different categories:
  * People (`people.json`)
  * Planets (`planets.json`)
  * Films (`films.json`)

Each of the data files has the same overall structure, though the individual data elements in each file contain slightly different fields relevant to the specific kind of data represented in the file.  For example, elements in `people.json` have fields like `name`, `height`, `mass`, etc., while elements in `films.json` have fields like `title`, `opening_crawl`, `director`, etc.  Take a minute to familiarize yourself with the format of each kind of data element because you will have to implement components to display each kind of data.

Your job for this assignment is to develop an app that lets you explore this data.  The app will have three main "pages", one for each kind of data.  On each of these pages, the user will be able to select one specific item from the corresponding collection of data to see more details about that item.  Below is a simple mock that demonstrates very roughly what the app might look like:

![Application mock](app-mock.jpg)

The application you write should contain three main structural elements, each of which is described below.  Importantly, you must use React Router to implement the application's navigational features.

## Navbar

The navbar should span the top of the application and should contain four things: a site title that links to the application's homepage (i.e. the root URL path, `/`), and three links to navigate to each of the "people", "planets", and "films" pages.  The link corresponding to the page that's currently "active" should be highlighted.

The navbar should be present on all pages in the application, but your code should have just a single implementation of the navbar that is incorporated across the app via a React Router root route.

## Sidebar

The sidebar should be positioned along the left side of the page and should contain a list of all of the elements in the data category corresponding to the "active" link in the navbar.  For example, if the user clicks the "people" link in the navbar, then a list of all of the characters from `people.json` should appear in the sidebar.  The data elements in the sidebar should be listed by name/title, as appropriate.

Each data element in the sidebar should be a link that functions as described below.  As with the navbar, the "active" sidebar link should be highlighted.

Like with the navbar, your code should have a single implementation of the sidebar that is capable of working with all three different data types (people, planets, and films).  The sidebar should be incorporated into the application either as part of the React Router root route or through nested routes.  In other words, the sidebar should appear higher in the route hierarchy than the main content pane.

## Main content pane

The main content pane should be positioned at the center of the application.  It should occupy all of the viewport space not occupied by the navbar or the sidebar.  When the user clicks on one of the sidebar links, a detailed view of the corresponding data element should be displayed in the main content pane.  For example, if the user clicks "Luke Skywalker" in the sidebar, a detailed view of the Luke Skywalker data should be displayed in the main content pane.

The detailed view should display all data fields for the corresponding data element, whatever type of element it happens to be (i.e. person, planet, or film).  To accomplish this, you should implement a separate component to display each different type of data element (i.e. `<Person>`, `<Planet>`, and `<Film>`).  Each component should accept a prop that allows one data element to be passed into it to control what is displayed.

For all data types, any data fields that contain an array should be rendered as an unordered list (using keys, of course), and any data fields that refer to other data elements should be rendered as links to those elements.  For example, a person's `homeworld` field should be rendered as a link to the corresponding planet, and a film's `characters` field should be rendered as an unordered list of links to the corresponding people.

## Other details

Here are a few other details about the app you'll need to implement:

  * If the user navigates to the root URL path (i.e. `/`, the application's "homepage") you should display a simple landing page with some basic text about the application.  This page should *NOT* display the sidebar, but it *should* still have the navbar.

  * When the user first clicks one of the links in the navbar, the main content pane should automatically display the information for the first element in the associated data set.  For example, if the user clicks the "planets" link in the navbar, the main content pane should display information about Tatooine, which is the first planet in `planets.json`.  **You should not accomplish this by manipulating the links in the navbar.**  The navbar links should not contain identifiers for specific data elements.  For example, the navbar links should be `/people`, `/planets`, and `/films`, not `/people/1`, `/planets/1`, and `/films/1`.  Instead you should implement a redirect using React Router navigational mechanisms like [the `<Navigate />` component](https://reactrouter.com/api/components/Navigate), [the `useNavigate()` hook](https://reactrouter.com/api/hooks/useNavigate), or a [data loader](https://reactrouter.com/start/data/data-loading) that uses [the `redirect()` utility function](https://reactrouter.com/api/utils/redirect).

  * You should implement a very basic "404" page to handle any URLs that don't correspond to valid pages in your application.  The 404 page should be rendered for completely invalid URLs (e.g. `/thisisnotavalidurl`) and also for valid-looking URLs that contain an invalid identifier for a person, planet, or film (e.g. `/people/12345`, where `12345` is not a valid person ID)  The 404 page should always render the navbar.

  * Be careful with the data, and don't assume every data index is used in each file.  Some indexes (like 17 in `people.json`) might be missing.

## Application styling

You will need to write CSS to implement some of the features described above (e.g. the layout of the navbar, sidebar, and main content pane and the highlighting of links in the navbar and sidebar).  However, beyond the very broad description above, there are no strict requirements about how the application should be styled.  You can use the application mock above as inspiration, but there's no need to closely match its styling.  In general, don't worry about implementing a highly polished application in terms of styling.  In other words, your application can be minimally styled, as long as it satisfies the requirements described above.

Note that the app is already set up so that you can write your CSS code in `src/index.css`.

## Running the application

The code you're provided with here was created using Vite.  Before the first time you run this app, make sure to run `npm install` to install needed dependencies.  Then, to run the app, you can run:
```
npm run dev
```
This will run the app using Vite's development server.  You should be able to visit the running app by viewing [http://localhost:5173](http://localhost:5173) (or whatever URL Vite gives you) to view the app in your browser.

## Assignment submission

We'll be using GitHub Classroom for this assignment, and you will submit your assignment via GitHub.  Just make sure your completed files are committed and pushed by the assignment's deadline to the main branch of the GitHub repo that was created for you by GitHub Classroom.  A good way to check whether your files are safely submitted is to look at the main branch of your assignment repo on the github.com website (i.e. https://github.com/osu-cs494-w26/assignment-2-YourGitHubUsername/). If your changes show up there, you can consider your files submitted.

## Assignment grading

This assignment is worth 100 points total.

* Navbar: 13 points
  * 3 points - Navbar spans the top of the application and is present on all pages
  * 3 points - Navbar contains working links to home page, people page, planets page, and films page
  * 2 points - The "active" link in the navbar is highlighted
  * 5 points - Navbar has a single implementation that is incorporated into the app via a React Router root route

* Sidebar: 17 points
  * 2 points - Sidebar is positioned on the left side of the app for all "people", "planets" and "films" pages.
  * 5 points - Sidebar contains a list of working links for all data elements in the category corresponding to the "active" link in the navbar
  * 2 points - Text of sidebar links contains name for people and planets and title for films
  * 2 points - The "active" link in the sidebar is highlighted
  * 3 points - Sidebar has a single implementation that is used for all three types of data (people, planets, and films)
  * 3 points - The sidebar is higher in the route hierarchy than the main content pane (e.g. it is incorporated via a root route or via nested routes)

* Main content pane: 10 points
  * 3 points - The main content pane displays all data fields associated with the "active" sidebar link
  * 3 points - Separate components are used to display data elements of different types (i.e. people, planets, and films)
  * 2 points - Any field of a data element that contains an array is rendered as an unordered list that uses keys as appropriate
  * 2 points - Any field of a data element that contains a reference to another data element is rendered as a working link to that element

* Additional requirements: 10 points
  * 3 points - The app renders a simple landing page on the `/` route that contains the navbar but not the sidebar
  * 3 points - The app uses some form of redirect to navigate to the page displaying the first element in the corresponding dataset when the user clicks a link in the navbar, as described above
  * 4 points - The app includes a "404" page that is rendered for all invalid URLs, including URLs that only contain an invalid ID for a person, planet, or film, as described above

* Understanding: 50 points
  * To earn these points, you must demonstrate a strong understanding of all aspects of the assignment and of your own implementation
