import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { TooltipModule } from 'primeng/tooltip';
import { CONTENT_LIST } from '../../../domain/constants/content-list.constants';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { MultiSelectModule } from 'primeng/multiselect';

interface Game {
  // this will still change when connected to a real api
  id: number;
  gameName: string;
  provider: string;
  enabled: boolean;
  priority: number;
  genre: string;
}

@Component({
  selector: 'app-games',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    InputTextModule,
    TableModule,
    TooltipModule,
    IconFieldModule,
    InputIconModule,
    FormsModule,
    SelectModule,
    TagModule,
    MultiSelectModule
  ],
  templateUrl: './games.component.html',
})
export class GamesComponent {
  protected readonly CONTENT_LIST = CONTENT_LIST;

  rowsAmountOptions = [10, 25, 50, 100];
  gamesList: Game[] = [];
  tableColumns: any[] = [];
  genreOptions: string[] = [];
  hasEditDeleteAccess = true; //should come from user permissions in a real app


  ngOnInit() {
    this.initializeTableColumns();
    this.loadGames();
    this.getAllGenres();
  }

  editGame(data: any) {
    console.log(data);
  }
  deleteGame(data: any) {
    console.log(data);
  }


  loadGames() {
    // this will be an api call in a real app
    this.gamesList = [
      { id: 1, gameName: 'Lucky Slots Deluxe', provider: 'NetEnt', enabled: true, priority: 1, genre: 'Slots' },
      { id: 2, gameName: 'Blackjack Pro', provider: 'Evolution Gaming', enabled: false, priority: 2, genre: 'Table Games' },
      { id: 3, gameName: 'Mega Fortune', provider: 'NetEnt', enabled: true, priority: 3, genre: 'Slots' },
      { id: 4, gameName: 'Live Roulette', provider: 'Pragmatic Play', enabled: true, priority: 4, genre: 'Table Games' },
      { id: 5, gameName: 'Book of Ra', provider: 'Novomatic', enabled: false, priority: 5, genre: 'Slots' },
      { id: 6, gameName: 'Starburst', provider: 'NetEnt', enabled: true, priority: 6, genre: 'Slots' }
    ]
  }

  /**
   * the arrangement of the columns is dictated by the order of the array
   * so if i want id to be the last column, just put it at the end of the array
   */
  initializeTableColumns() {
    this.tableColumns = [
      { field: 'id', header: 'ID', sortable: true, filterable: true, filterType: 'text', filterInputWidth: 'w-[90px]', filterShowMenu: true },
      { field: 'gameName', header: 'Game Name', sortable: true, filterable: true, filterType: 'text', filterInputWidth: 'w-[150px]', filterShowMenu: true },
      { field: 'provider', header: 'Provider', sortable: true, filterable: true, filterType: 'text', filterInputWidth: 'w-[150px]', filterShowMenu: true },
      { field: 'enabled', header: 'Enabled', sortable: true, filterable: true, filterType: 'text', filterInputWidth: 'w-[200px]', filterShowMenu: true },
      { field: 'priority', header: 'Priority', sortable: true, filterable: true, filterType: 'multi-select', filterInputWidth: 'w-[200px]', filterShowMenu: false, },
      { field: 'genre', header: 'Genre', sortable: true, filterable: true, filterType: 'single-select', filterInputWidth: 'w-[100px]', filterShowMenu: false, filterOptions: this.genreOptions},
      { field: 'actions', header: 'Actions', sortable: false, filterable: false, filterType: 'none', textAlign: 'center', filterShowMenu: false },
    ];
  }

  getAllGenres() {
    this.gamesList.forEach(game => {
      if (!this.genreOptions.includes(game.genre)) {
        this.genreOptions.push(game.genre);
      }
    });
    console.log(this.genreOptions);
  }
}