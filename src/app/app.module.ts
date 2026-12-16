import {LOCALE_ID, NgModule} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import { NavigationComponent } from './components/navigation/navigation.component';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from "@angular/common/http";
import {httpInterceptorProviders} from "./services/jwt/auth-interceptor";
import { MainComponent } from './components/main/main.component';
import {registerLocaleData} from "@angular/common";
import localeFr from '@angular/common/locales/fr';
import { NavKeyDownDirective } from './directives/nav-key-down.directive';
registerLocaleData(localeFr);

@NgModule({ declarations: [
        AppComponent,
        MainComponent,
        NavigationComponent,
        NavKeyDownDirective,
    ],
    exports: [],
    bootstrap: [AppComponent], imports: [BrowserModule,
        AppRoutingModule,
        ReactiveFormsModule,
        NgbModule,
        FormsModule], providers: [
        { provide: LOCALE_ID, useValue: "fr-FR" },
        httpInterceptorProviders,
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
    ] })
export class AppModule { }
